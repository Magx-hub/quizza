use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::content_standard::ContentStandard;

impl Database {
    pub fn create_content_standard(&self, sub_strand_id: i64, code: &str, description: &str) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("INSERT INTO content_standards (sub_strand_id, code, description) VALUES (?, ?, ?)")?;
        let result = stmt.insert(params![sub_strand_id, code, description])?;
        Ok(result)
    }

    pub fn get_content_standards(&self) -> DbResult<Vec<ContentStandard>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, sub_strand_id, code, description FROM content_standards ORDER BY id")?;
        let content_standard_iter = stmt.query_map(params![], |row| {
            Ok(ContentStandard {
                id: row.get(0)?,
                sub_strand_id: row.get(1)?,
                code: row.get(2)?,
                description: row.get(3)?,
            })
        })?;

        let mut content_standards = Vec::new();
        for content_standard in content_standard_iter {
            content_standards.push(content_standard?);
        }

        Ok(content_standards)
    }

    pub fn get_content_standards_by_sub_strand(&self, sub_strand_id: i64) -> DbResult<Vec<ContentStandard>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, sub_strand_id, code, description FROM content_standards WHERE sub_strand_id = ? ORDER BY id")?;
        let content_standard_iter = stmt.query_map(params![sub_strand_id], |row| {
            Ok(ContentStandard {
                id: row.get(0)?,
                sub_strand_id: row.get(1)?,
                code: row.get(2)?,
                description: row.get(3)?,
            })
        })?;

        let mut content_standards = Vec::new();
        for content_standard in content_standard_iter {
            content_standards.push(content_standard?);
        }

        Ok(content_standards)
    }

    pub fn get_content_standard(&self, content_standard_id: i64) -> DbResult<ContentStandard> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, sub_strand_id, code, description FROM content_standards WHERE id = ?")?;
        let content_standard = stmt.query_row(params![content_standard_id], |row| {
            Ok(ContentStandard {
                id: row.get(0)?,
                sub_strand_id: row.get(1)?,
                code: row.get(2)?,
                description: row.get(3)?,
            })
        })?;

        Ok(content_standard)
    }

    pub fn update_content_standard(&self, content_standard_id: i64, sub_strand_id: i64, code: &str, description: &str) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE content_standards SET sub_strand_id = ?, code = ?, description = ? WHERE id = ?")?;
        stmt.execute(params![sub_strand_id, code, description, content_standard_id])?;
        Ok(())
    }

    pub fn delete_content_standard(&self, content_standard_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM content_standards WHERE id = ?")?;
        stmt.execute(params![content_standard_id])?;
        Ok(())
    }
}