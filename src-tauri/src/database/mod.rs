// use chrono::Local;
use rusqlite::{OpenFlags, Transaction};
// use rusqlite::backup::Backup;
use log::{error, info};
use r2d2::{Pool, PooledConnection};
use r2d2_sqlite::SqliteConnectionManager;
use std::fs;
use std::path::{Path, PathBuf};
use std::time::Duration;

pub mod content_standards;
pub mod contestants;
pub mod curriculum;
pub mod dashboard;
pub mod errors;
pub mod exam_questions;
pub mod exams;
pub mod houses;
pub mod indicators;
pub mod levels;
pub mod option_items;
pub mod question_indicators;
pub mod questions;
pub mod seed;
pub mod strands;
pub mod study_notes;
pub mod sub_strands;
pub mod subjects;
pub mod users;

pub use errors::DatabaseError;
pub type DbResult<T> = Result<T, DatabaseError>;

#[derive(Debug, Clone)]
pub struct DatabaseConfig {
    pub path: PathBuf,
    pub pool_size: u32,
    pub connection_timeout: Duration,
    pub cache_size: i32,
    pub enable_foreign_keys: bool,
    pub enable_wal: bool,
}

impl Default for DatabaseConfig {
    fn default() -> Self {
        Self {
            path: PathBuf::from("../data/lms.db"),
            pool_size: 10,
            connection_timeout: Duration::from_secs(30),
            cache_size: 2000, // 2MB
            enable_foreign_keys: true,
            enable_wal: true,
        }
    }
}

pub struct Database {
    pool: Pool<SqliteConnectionManager>,
    config: DatabaseConfig,
}

impl Database {
    pub fn new(config: DatabaseConfig) -> DbResult<Self> {
        info!("Initializing database with config: {:?}", config);

        // Ensure directory exists
        if let Some(parent) = Path::new(&config.path).parent() {
            fs::create_dir_all(parent)?;
        }

        let manager = SqliteConnectionManager::file(&config.path)
            .with_flags(OpenFlags::SQLITE_OPEN_CREATE | OpenFlags::SQLITE_OPEN_READ_WRITE);

        let pool = Pool::builder()
            .max_size(config.pool_size)
            .connection_timeout(config.connection_timeout)
            .build(manager)?;

        let db = Self { pool, config };
        db.initialize()?;
        Ok(db)
    }

    pub fn get_connection(&self) -> DbResult<PooledConnection<SqliteConnectionManager>> {
        self.pool.get().map_err(DatabaseError::from)
    }

    pub fn transaction<T, F>(&self, f: F) -> DbResult<T>
    where
        F: FnOnce(&Transaction) -> DbResult<T>,
    {
        let mut conn = self.get_connection()?;
        let tx = conn.transaction()?;
        match f(&tx) {
            Ok(result) => {
                tx.commit()?;
                Ok(result)
            }
            Err(e) => {
                if let Err(rollback_err) = tx.rollback() {
                    error!("Failed to rollback transaction: {}", rollback_err);
                }
                Err(e)
            }
        }
    }

    pub fn initialize(&self) -> DbResult<()> {
        info!("Initializing database schema and settings");
        let conn = self.get_connection()?;

        // Configure database settings
        if self.config.enable_wal {
            conn.pragma_update(None, "journal_mode", "WAL")?;
        }
        if self.config.enable_foreign_keys {
            conn.pragma_update(None, "foreign_keys", "OFF")?;
        }
        conn.pragma_update(None, "synchronous", "NORMAL")?;
        conn.pragma_update(None, "cache_size", -self.config.cache_size)?;

        self.transaction(|tx| {
            // Create tables
            self.create_users_table(tx)?;
            self.create_levels_table(tx)?;
            self.create_subjects_table(tx)?;
            self.create_strands_table(tx)?;
            self.create_sub_strands_table(tx)?;
            self.create_content_standards_table(tx)?;
            self.create_indicators_table(tx)?;
            self.create_questions_table(tx)?;
            self.create_options_table(tx)?;
            self.create_question_indicators_table(tx)?;
            self.create_exams_table(tx)?;
            self.create_exam_questions_table(tx)?;
            self.create_houses_table(tx)?;
            self.create_contestants_table(tx)?;
            self.create_study_notes_table(tx)?;
            self.create_slides_table(tx)?;

            // Migrations for new columns (ignore errors if they exist)
            let _ = tx.execute("ALTER TABLE questions ADD COLUMN curriculum_code TEXT", []);
            let _ = tx.execute("ALTER TABLE questions ADD COLUMN subject TEXT", []);
            let _ = tx.execute("ALTER TABLE questions ADD COLUMN strand TEXT", []);
            let _ = tx.execute("ALTER TABLE questions ADD COLUMN sub_strand TEXT", []);
            let _ = tx.execute("ALTER TABLE questions ADD COLUMN content_standard TEXT", []);
            let _ = tx.execute("ALTER TABLE questions ADD COLUMN indicator TEXT", []);
            let _ = tx.execute("ALTER TABLE questions ADD COLUMN image_path TEXT", []);
            let _ = tx.execute("ALTER TABLE exams ADD COLUMN total_marks INTEGER", []);
            let _ = tx.execute("ALTER TABLE exams ADD COLUMN instructions TEXT", []);
            let _ = tx.execute(
                "ALTER TABLE exams ADD COLUMN status TEXT DEFAULT 'draft'",
                [],
            );
            // New migrations for slides table
            let _ = tx.execute("ALTER TABLE slides ADD COLUMN is_flashcard BOOLEAN DEFAULT FALSE", []);
            let _ = tx.execute("ALTER TABLE slides ADD COLUMN flashcard_answer TEXT", []);
            let _ = tx.execute("ALTER TABLE slides ADD COLUMN linked_questions TEXT", []);

            // Create indexes
            self.create_indexes(tx)?;

            Ok(())
        })?;

        if self.config.enable_foreign_keys {
            conn.pragma_update(None, "foreign_keys", "ON")?;
        }

        Ok(())
    }

    fn create_users_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                role TEXT NOT NULL CHECK (role IN ('admin', 'teacher', 'student')),
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )",
            [],
        )?;
        Ok(())
    }

    fn create_levels_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS levels (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL UNIQUE
            )",
            [],
        )?;
        Ok(())
    }

    fn create_subjects_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS subjects (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                level_id INTEGER NOT NULL,
                name TEXT NOT NULL,
                FOREIGN KEY (level_id) REFERENCES levels(id) ON DELETE CASCADE,
                UNIQUE (level_id, name)
            )",
            [],
        )?;
        Ok(())
    }

    fn create_strands_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS strands (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                subject_id INTEGER NOT NULL,
                code TEXT NOT NULL,
                name TEXT NOT NULL,
                FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE,
                UNIQUE (subject_id, code)
            )",
            [],
        )?;
        Ok(())
    }

    fn create_sub_strands_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS sub_strands (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                strand_id INTEGER NOT NULL,
                code TEXT NOT NULL,
                name TEXT NOT NULL,
                FOREIGN KEY (strand_id) REFERENCES strands(id) ON DELETE CASCADE,
                UNIQUE (strand_id, code)
            )",
            [],
        )?;
        Ok(())
    }

    fn create_content_standards_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS content_standards (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                sub_strand_id INTEGER NOT NULL,
                code TEXT NOT NULL,
                description TEXT NOT NULL,
                FOREIGN KEY (sub_strand_id) REFERENCES sub_strands(id) ON DELETE CASCADE,
                UNIQUE (sub_strand_id, code)
            )",
            [],
        )?;
        Ok(())
    }

    fn create_indicators_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS indicators (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                content_standard_id INTEGER NOT NULL,
                code TEXT NOT NULL,
                description TEXT NOT NULL,
                FOREIGN KEY (content_standard_id) REFERENCES content_standards(id) ON DELETE CASCADE,
                UNIQUE (content_standard_id, code)
            )",
            [],
        )?;
        Ok(())
    }

    fn create_questions_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS questions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                type TEXT NOT NULL CHECK (type IN ('mcq', 'essay')),
                text TEXT NOT NULL,
                difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')),
                marks INTEGER NOT NULL CHECK (marks > 0),
                created_by INTEGER NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                curriculum_code TEXT,
                subject TEXT,
                strand TEXT,
                sub_strand TEXT,
                content_standard TEXT,
                indicator TEXT,
                image_path TEXT,
                FOREIGN KEY (created_by) REFERENCES users(id)
            )",
            [],
        )?;
        Ok(())
    }

    fn create_options_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS options (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                question_id INTEGER NOT NULL,
                label TEXT NOT NULL CHECK (label IN ('A', 'B', 'C', 'D')),
                text TEXT NOT NULL,
                is_correct BOOLEAN NOT NULL DEFAULT 0,
                FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
                UNIQUE (question_id, label)
            )",
            [],
        )?;
        Ok(())
    }

    fn create_question_indicators_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS question_indicators (
                question_id INTEGER NOT NULL,
                indicator_id INTEGER NOT NULL,
                PRIMARY KEY (question_id, indicator_id),
                FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
                FOREIGN KEY (indicator_id) REFERENCES indicators(id) ON DELETE CASCADE
            )",
            [],
        )?;
        Ok(())
    }

    fn create_exams_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS exams (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                subject_id INTEGER NOT NULL,
                duration INTEGER NOT NULL,
                created_by INTEGER NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (subject_id) REFERENCES subjects(id),
                FOREIGN KEY (created_by) REFERENCES users(id)
            )",
            [],
        )?;
        Ok(())
    }

    fn create_exam_questions_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS exam_questions (
                exam_id INTEGER NOT NULL,
                question_id INTEGER NOT NULL,
                position INTEGER NOT NULL,
                PRIMARY KEY (exam_id, question_id),
                FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE,
                FOREIGN KEY (question_id) REFERENCES questions(id)
            )",
            [],
        )?;
        Ok(())
    }

    fn create_houses_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS houses (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL UNIQUE,
                color TEXT NOT NULL,
                points INTEGER NOT NULL DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )",
            [],
        )?;
        Ok(())
    }

    fn create_indexes(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute_batch(
            "
            CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
            CREATE INDEX IF NOT EXISTS idx_subjects_level ON subjects(level_id);
            CREATE INDEX IF NOT EXISTS idx_strands_subject ON strands(subject_id);
            CREATE INDEX IF NOT EXISTS idx_strands_code ON strands(code);
            CREATE INDEX IF NOT EXISTS idx_sub_strands_strand ON sub_strands(strand_id);
            CREATE INDEX IF NOT EXISTS idx_sub_strands_code ON sub_strands(code);
            CREATE INDEX IF NOT EXISTS idx_content_standards_sub_strand ON content_standards(sub_strand_id);
            CREATE INDEX IF NOT EXISTS idx_content_standards_code ON content_standards(code);
            CREATE INDEX IF NOT EXISTS idx_indicators_content_standard ON indicators(content_standard_id);
            CREATE INDEX IF NOT EXISTS idx_indicators_code ON indicators(code);
            CREATE INDEX IF NOT EXISTS idx_questions_type ON questions(type);
            CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON questions(difficulty);
            CREATE INDEX IF NOT EXISTS idx_options_question ON options(question_id);
            CREATE INDEX IF NOT EXISTS idx_qi_indicator ON question_indicators(indicator_id);
            CREATE INDEX IF NOT EXISTS idx_exams_subject ON exams(subject_id);
            CREATE INDEX IF NOT EXISTS idx_houses_name ON houses(name);
            CREATE INDEX IF NOT EXISTS idx_contestants_name ON contestants(name);
            CREATE INDEX IF NOT EXISTS idx_contestants_house ON contestants(house_id);
            "
        )?;
        Ok(())
    }

    fn create_contestants_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS contestants (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                level TEXT NOT NULL,
                house_id INTEGER NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (house_id) REFERENCES houses(id)
            )",
            [],
        )?;
        Ok(())
    }

    fn create_study_notes_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS study_notes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                indicator_id INTEGER,
                content_standard_id INTEGER,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (indicator_id) REFERENCES indicators(id) ON DELETE SET NULL,
                FOREIGN KEY (content_standard_id) REFERENCES content_standards(id) ON DELETE SET NULL
            )",
            [],
        )?;
        Ok(())
    }

    fn create_slides_table(&self, tx: &Transaction) -> DbResult<()> {
        tx.execute(
            "CREATE TABLE IF NOT EXISTS slides (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                note_id INTEGER NOT NULL,
                content TEXT,
                image_path TEXT,
                position INTEGER NOT NULL,
                FOREIGN KEY (note_id) REFERENCES study_notes(id) ON DELETE CASCADE
            )",
            [],
        )?;
        Ok(())
    }
}
