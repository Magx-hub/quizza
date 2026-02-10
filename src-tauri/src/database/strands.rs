use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::strand::Strand;

impl Database {
    pub fn create_strand(&self, subject_id: i64, code: &str, name: &str) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("INSERT INTO strands (subject_id, code, name) VALUES (?, ?, ?)")?;
        let result = stmt.insert(params![subject_id, code, name])?;
        Ok(result)
    }

    pub fn get_strands(&self) -> DbResult<Vec<Strand>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, subject_id, code, name FROM strands ORDER BY id")?;
        let strand_iter = stmt.query_map(params![], |row| {
            Ok(Strand {
                id: row.get(0)?,
                subject_id: row.get(1)?,
                code: row.get(2)?,
                name: row.get(3)?,
            })
        })?;

        let mut strands = Vec::new();
        for strand in strand_iter {
            strands.push(strand?);
        }

        Ok(strands)
    }

    pub fn get_strands_by_subject(&self, subject_id: i64) -> DbResult<Vec<Strand>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, subject_id, code, name FROM strands WHERE subject_id = ? ORDER BY id")?;
        let strand_iter = stmt.query_map(params![subject_id], |row| {
            Ok(Strand {
                id: row.get(0)?,
                subject_id: row.get(1)?,
                code: row.get(2)?,
                name: row.get(3)?,
            })
        })?;

        let mut strands = Vec::new();
        for strand in strand_iter {
            strands.push(strand?);
        }

        Ok(strands)
    }

    pub fn get_strand(&self, strand_id: i64) -> DbResult<Strand> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, subject_id, code, name FROM strands WHERE id = ?")?;
        let strand = stmt.query_row(params![strand_id], |row| {
            Ok(Strand {
                id: row.get(0)?,
                subject_id: row.get(1)?,
                code: row.get(2)?,
                name: row.get(3)?,
            })
        })?;

        Ok(strand)
    }

    pub fn update_strand(&self, strand_id: i64, subject_id: i64, code: &str, name: &str) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE strands SET subject_id = ?, code = ?, name = ? WHERE id = ?")?;
        stmt.execute(params![subject_id, code, name, strand_id])?;
        Ok(())
    }

    pub fn delete_strand(&self, strand_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM strands WHERE id = ?")?;
        stmt.execute(params![strand_id])?;
        Ok(())
    }
}