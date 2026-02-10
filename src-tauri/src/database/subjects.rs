use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::subject::Subject;

impl Database {
    pub fn create_subject(&self, level_id: i64, name: &str) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("INSERT INTO subjects (level_id, name) VALUES (?, ?)")?;
        let result = stmt.insert(params![level_id, name])?;
        Ok(result)
    }

    pub fn get_subjects(&self) -> DbResult<Vec<Subject>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, level_id, name FROM subjects ORDER BY id")?;
        let subject_iter = stmt.query_map(params![], |row| {
            Ok(Subject {
                id: row.get(0)?,
                level_id: row.get(1)?,
                name: row.get(2)?,
            })
        })?;

        let mut subjects = Vec::new();
        for subject in subject_iter {
            subjects.push(subject?);
        }

        Ok(subjects)
    }

    pub fn get_subjects_by_level(&self, level_id: i64) -> DbResult<Vec<Subject>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, level_id, name FROM subjects WHERE level_id = ? ORDER BY id")?;
        let subject_iter = stmt.query_map(params![level_id], |row| {
            Ok(Subject {
                id: row.get(0)?,
                level_id: row.get(1)?,
                name: row.get(2)?,
            })
        })?;

        let mut subjects = Vec::new();
        for subject in subject_iter {
            subjects.push(subject?);
        }

        Ok(subjects)
    }

    pub fn get_subject(&self, subject_id: i64) -> DbResult<Subject> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, level_id, name FROM subjects WHERE id = ?")?;
        let subject = stmt.query_row(params![subject_id], |row| {
            Ok(Subject {
                id: row.get(0)?,
                level_id: row.get(1)?,
                name: row.get(2)?,
            })
        })?;

        Ok(subject)
    }

    pub fn update_subject(&self, subject_id: i64, level_id: i64, name: &str) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE subjects SET level_id = ?, name = ? WHERE id = ?")?;
        stmt.execute(params![level_id, name, subject_id])?;
        Ok(())
    }

    pub fn delete_subject(&self, subject_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM subjects WHERE id = ?")?;
        stmt.execute(params![subject_id])?;
        Ok(())
    }
}