use crate::database::{Database, DbResult};
use rusqlite::params;

impl Database {
    /// Seeds sample data: houses (Eagle, Falcon), level Basic 8, subject English Language,
    /// one strand → sub_strand → content standard → indicator, and sample questions.
    /// Idempotent: skips if "Basic 8" level already exists.
    pub fn seed_sample_data(&self) -> DbResult<()> {
        self.transaction(|tx| {
            let already: i64 = tx.query_row(
                "SELECT COUNT(*) FROM levels WHERE name = ?",
                params!["Basic 8"],
                |r| r.get(0),
            )?;
            if already > 0 {
                return Ok(());
            }

            // Ensure at least one user (for question created_by)
            let user_count: i64 = tx.query_row("SELECT COUNT(*) FROM users", [], |r| r.get(0))?;
            let created_by: i64 = if user_count == 0 {
                tx.execute(
                    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
                    params!["Admin", "admin@quizza.local", "placeholder", "admin"],
                )?;
                tx.last_insert_rowid()
            } else {
                tx.query_row("SELECT id FROM users LIMIT 1", [], |r| r.get(0))?
            };

            // Houses: Eagle, Falcon
            let house_count: i64 = tx.query_row("SELECT COUNT(*) FROM houses", [], |r| r.get(0))?;
            if house_count == 0 {
                tx.execute(
                    "INSERT INTO houses (name, color, points) VALUES ('Eagle', '#d97706', 0)",
                    [],
                )?;
                tx.execute(
                    "INSERT INTO houses (name, color, points) VALUES ('Falcon', '#2563eb', 0)",
                    [],
                )?;
            }

            // Level: Basic 8
            tx.execute("INSERT INTO levels (name) VALUES ('Basic 8')", [])?;
            let level_id: i64 = tx.last_insert_rowid();

            // Subject: English Language
            tx.execute(
                "INSERT INTO subjects (level_id, name) VALUES (?, 'English Language')",
                params![level_id],
            )?;
            let subject_id: i64 = tx.last_insert_rowid();

            // Strand
            tx.execute(
                "INSERT INTO strands (subject_id, code, name) VALUES (?, '1', 'Reading')",
                params![subject_id],
            )?;
            let strand_id: i64 = tx.last_insert_rowid();

            // Sub-strand
            tx.execute(
                "INSERT INTO sub_strands (strand_id, code, name) VALUES (?, '1.1', 'Comprehension')",
                params![strand_id],
            )?;
            let sub_strand_id: i64 = tx.last_insert_rowid();

            // Content standard
            tx.execute(
                "INSERT INTO content_standards (sub_strand_id, code, description) VALUES (?, '1.1.1', 'Identify main ideas in a text')",
                params![sub_strand_id],
            )?;
            let content_standard_id: i64 = tx.last_insert_rowid();

            // Indicator
            tx.execute(
                "INSERT INTO indicators (content_standard_id, code, description) VALUES (?, 'B8.1.1.1.1', 'Identify the main idea of a given passage')",
                params![content_standard_id],
            )?;
            let indicator_id: i64 = tx.last_insert_rowid();

            // Sample questions (MCQ)
            let curriculum_code = "B8.1.1.1.1";
            let subject_name = "English Language";
            let strand_name = "Reading";
            let sub_strand_name = "Comprehension";
            let content_standard_code = "1.1.1";

            // Question 1
            tx.execute(
                "INSERT INTO questions (type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator) VALUES ('mcq', 'What is the main idea of a passage?', 'easy', 2, ?, ?, ?, ?, ?, ?, ?)",
                params![created_by, curriculum_code, subject_name, strand_name, sub_strand_name, content_standard_code, curriculum_code],
            )?;
            let q1_id: i64 = tx.last_insert_rowid();
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'A', 'The central theme', 1)", params![q1_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'B', 'A minor detail', 0)", params![q1_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'C', 'The author''s name', 0)", params![q1_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'D', 'The publication date', 0)", params![q1_id])?;
            tx.execute("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)", params![q1_id, indicator_id])?;

            // Question 2
            tx.execute(
                "INSERT INTO questions (type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator) VALUES ('mcq', 'Which best describes comprehension?', 'easy', 2, ?, ?, ?, ?, ?, ?, ?)",
                params![created_by, curriculum_code, subject_name, strand_name, sub_strand_name, content_standard_code, curriculum_code],
            )?;
            let q2_id: i64 = tx.last_insert_rowid();
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'A', 'Understanding what you read', 1)", params![q2_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'B', 'Reading quickly', 0)", params![q2_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'C', 'Memorising words', 0)", params![q2_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'D', 'Writing summaries', 0)", params![q2_id])?;
            tx.execute("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)", params![q2_id, indicator_id])?;

            // Question 3
            tx.execute(
                "INSERT INTO questions (type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator) VALUES ('mcq', 'The main idea of a paragraph is usually found in:', 'medium', 2, ?, ?, ?, ?, ?, ?, ?)",
                params![created_by, curriculum_code, subject_name, strand_name, sub_strand_name, content_standard_code, curriculum_code],
            )?;
            let q3_id: i64 = tx.last_insert_rowid();
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'A', 'The first or last sentence', 1)", params![q3_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'B', 'The middle sentence only', 0)", params![q3_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'C', 'Every sentence', 0)", params![q3_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'D', 'The title only', 0)", params![q3_id])?;
            tx.execute("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)", params![q3_id, indicator_id])?;
            Ok(())
        })
    }

    pub fn seed_mathematics_data(&self) -> DbResult<()> {
        self.transaction(|tx| {
            let already: i64 = tx.query_row(
                "SELECT COUNT(*) FROM levels WHERE name = ?",
                params!["Basic 7"],
                |r| r.get(0),
            )?;
            if already > 0 {
                return Ok(());
            }

            // Ensure admin user exists
            let user_count: i64 = tx.query_row("SELECT COUNT(*) FROM users", [], |r| r.get(0))?;
            let created_by: i64 = if user_count == 0 {
                tx.execute(
                    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
                    params!["Admin", "admin@quizza.local", "placeholder", "admin"],
                )?;
                tx.last_insert_rowid()
            } else {
                tx.query_row("SELECT id FROM users LIMIT 1", [], |r| r.get(0))?
            };

            // Level: Basic 7
            tx.execute("INSERT INTO levels (name) VALUES ('Basic 7')", [])?;
            let level_id: i64 = tx.last_insert_rowid();

            // Subject: Mathematics
            tx.execute(
                "INSERT INTO subjects (level_id, name) VALUES (?, 'Mathematics')",
                params![level_id],
            )?;
            let subject_id: i64 = tx.last_insert_rowid();

            // STRAND 1: NUMBER
            tx.execute(
                "INSERT INTO strands (subject_id, code, name) VALUES (?, '1', 'Number')",
                params![subject_id],
            )?;
            let strand1_id: i64 = tx.last_insert_rowid();
            let strand_name = "Number";
            let subject_name = "Mathematics";

            // SUB-STRAND 1: Number and Numeration System
            tx.execute(
                "INSERT INTO sub_strands (strand_id, code, name) VALUES (?, '1.1', 'Number and Numeration System')",
                params![strand1_id],
            )?;
            let ss1_1_id: i64 = tx.last_insert_rowid();
            let sub_strand_name = "Number and Numeration System";

            // Content Standard B7.1.1.1
            tx.execute(
                "INSERT INTO content_standards (sub_strand_id, code, description) VALUES (?, 'B7.1.1.1', 'Demonstrate understanding and use of place value for expressing quantities recorded as base ten numerals, including rounding to given decimal places and significant figures.')",
                params![ss1_1_id],
            )?;
            let cs_7_1_1_1_id: i64 = tx.last_insert_rowid();
            let cs_code = "B7.1.1.1";

            // Indicator B7.1.1.1.1 (Exercise 1)
            tx.execute(
                "INSERT INTO indicators (content_standard_id, code, description) VALUES (?, 'B7.1.1.1.1', 'Modelling Large Numbers using multi-base blocks')",
                params![cs_7_1_1_1_id],
            )?;
            let ind_7_1_1_1_1_id: i64 = tx.last_insert_rowid();
            let indicator_code = "B7.1.1.1.1";

            // Question 1: Modelling
            tx.execute(
                "INSERT INTO questions (type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator) VALUES ('essay', 'If one multi-base block represents 100,000,000, how many blocks are needed to represent 4,950,000,000?', 'medium', 2, ?, ?, ?, ?, ?, ?, ?)",
                params![created_by, indicator_code, subject_name, strand_name, sub_strand_name, cs_code, indicator_code],
            )?;
            let q1_id = tx.last_insert_rowid();
            tx.execute("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)", params![q1_id, ind_7_1_1_1_1_id])?;

            // Indicator B7.1.1.1.2 (Exercise 2)
            tx.execute(
                "INSERT INTO indicators (content_standard_id, code, description) VALUES (?, 'B7.1.1.1.2', 'Comparing and Ordering Whole Numbers')",
                params![cs_7_1_1_1_id],
            )?;
            let ind_7_1_1_1_2_id: i64 = tx.last_insert_rowid();
            let ind_code_2 = "B7.1.1.1.2";

            // Question 2: Ordering
            tx.execute(
                "INSERT INTO questions (type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator) VALUES ('mcq', 'Arrange the following numbers in ascending order: 6,305,000,000; 6,350,000,000; 6,300,000,000', 'easy', 2, ?, ?, ?, ?, ?, ?, ?)",
                params![created_by, ind_code_2, subject_name, strand_name, sub_strand_name, cs_code, ind_code_2],
            )?;
            let q2_id = tx.last_insert_rowid();
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'A', '6,300,000,000; 6,305,000,000; 6,350,000,000', 1)", params![q2_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'B', '6,350,000,000; 6,305,000,000; 6,300,000,000', 0)", params![q2_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'C', '6,305,000,000; 6,300,000,000; 6,350,000,000', 0)", params![q2_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'D', '6,300,000,000; 6,350,000,000; 6,305,000,000', 0)", params![q2_id])?;
            tx.execute("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)", params![q2_id, ind_7_1_1_1_2_id])?;

            // SUB-STRAND 2: Number Operations
            tx.execute(
                "INSERT INTO sub_strands (strand_id, code, name) VALUES (?, '1.2', 'Number Operations')",
                params![strand1_id],
            )?;
            let ss1_2_id: i64 = tx.last_insert_rowid();
            let ss_name_2 = "Number Operations";

            // Content Standard B7.1.2.1
            tx.execute(
                "INSERT INTO content_standards (sub_strand_id, code, description) VALUES (?, 'B7.1.2.1', 'Demonstrate understanding of multiplication and division of numbers, including powers of 10, using mental mathematics strategies.')",
                params![ss1_2_id],
            )?;
            let cs_7_1_2_1_id: i64 = tx.last_insert_rowid();
            let cs_code_2 = "B7.1.2.1";

            // Indicator B7.1.2.1.1 (Exercise 1)
            tx.execute(
                "INSERT INTO indicators (content_standard_id, code, description) VALUES (?, 'B7.1.2.1.1', 'Multiplying and Dividing by Powers of 10')",
                params![cs_7_1_2_1_id],
            )?;
            let ind_7_1_2_1_1_id: i64 = tx.last_insert_rowid();
            let ind_code_3 = "B7.1.2.1.1";

            // Question 3: Powers of 10
            tx.execute(
                "INSERT INTO questions (type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator) VALUES ('mcq', 'What is the result of 3.08 × 1,000?', 'easy', 1, ?, ?, ?, ?, ?, ?, ?)",
                params![created_by, ind_code_3, subject_name, strand_name, ss_name_2, cs_code_2, ind_code_3],
            )?;
            let q3_id = tx.last_insert_rowid();
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'A', '30.8', 0)", params![q3_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'B', '308', 0)", params![q3_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'C', '3,080', 1)", params![q3_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'D', '30,800', 0)", params![q3_id])?;
            tx.execute("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)", params![q3_id, ind_7_1_2_1_1_id])?;

            // Content Standard B7.1.2.3
            tx.execute(
                "INSERT INTO content_standards (sub_strand_id, code, description) VALUES (?, 'B7.1.2.3', 'Demonstrate understanding and use of powers of natural numbers in solving problems.')",
                params![ss1_2_id],
            )?;
            let cs_7_1_2_3_id: i64 = tx.last_insert_rowid();
            let cs_code_3 = "B7.1.2.3";

            // Indicator B7.1.2.3.4 (Exercise 10)
            tx.execute(
                "INSERT INTO indicators (content_standard_id, code, description) VALUES (?, 'B7.1.2.3.4', 'Evaluating Index Form')",
                params![cs_7_1_2_3_id],
            )?;
            let ind_7_1_2_3_4_id: i64 = tx.last_insert_rowid();
            let ind_code_4 = "B7.1.2.3.4";

            // Question 4: Powers
            tx.execute(
                "INSERT INTO questions (type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator) VALUES ('mcq', 'Evaluate 2^4 + 3^2', 'medium', 2, ?, ?, ?, ?, ?, ?, ?)",
                params![created_by, ind_code_4, subject_name, strand_name, ss_name_2, cs_code_3, ind_code_4],
            )?;
            let q4_id = tx.last_insert_rowid();
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'A', '17', 0)", params![q4_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'B', '25', 1)", params![q4_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'C', '14', 0)", params![q4_id])?;
            tx.execute("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, 'D', '32', 0)", params![q4_id])?;
            tx.execute("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)", params![q4_id, ind_7_1_2_3_4_id])?;

            Ok(())
        })
    }
}
