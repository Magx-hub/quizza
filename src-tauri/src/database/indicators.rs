use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::indicator::Indicator;

impl Database {
    pub fn create_indicator(&self, content_standard_id: i64, code: &str, description: &str) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("INSERT INTO indicators (content_standard_id, code, description) VALUES (?, ?, ?)")?;
        let result = stmt.insert(params![content_standard_id, code, description])?;
        Ok(result)
    }

    pub fn get_indicators(&self) -> DbResult<Vec<Indicator>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, content_standard_id, code, description FROM indicators ORDER BY id")?;
        let indicator_iter = stmt.query_map(params![], |row| {
            Ok(Indicator {
                id: row.get(0)?,
                content_standard_id: row.get(1)?,
                code: row.get(2)?,
                description: row.get(3)?,
            })
        })?;

        let mut indicators = Vec::new();
        for indicator in indicator_iter {
            indicators.push(indicator?);
        }

        Ok(indicators)
    }

    pub fn get_indicators_by_content_standard(&self, content_standard_id: i64) -> DbResult<Vec<Indicator>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, content_standard_id, code, description FROM indicators WHERE content_standard_id = ? ORDER BY id")?;
        let indicator_iter = stmt.query_map(params![content_standard_id], |row| {
            Ok(Indicator {
                id: row.get(0)?,
                content_standard_id: row.get(1)?,
                code: row.get(2)?,
                description: row.get(3)?,
            })
        })?;

        let mut indicators = Vec::new();
        for indicator in indicator_iter {
            indicators.push(indicator?);
        }

        Ok(indicators)
    }

    pub fn get_indicator(&self, indicator_id: i64) -> DbResult<Indicator> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, content_standard_id, code, description FROM indicators WHERE id = ?")?;
        let indicator = stmt.query_row(params![indicator_id], |row| {
            Ok(Indicator {
                id: row.get(0)?,
                content_standard_id: row.get(1)?,
                code: row.get(2)?,
                description: row.get(3)?,
            })
        })?;

        Ok(indicator)
    }

    pub fn update_indicator(&self, indicator_id: i64, content_standard_id: i64, code: &str, description: &str) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE indicators SET content_standard_id = ?, code = ?, description = ? WHERE id = ?")?;
        stmt.execute(params![content_standard_id, code, description, indicator_id])?;
        Ok(())
    }

    pub fn delete_indicator(&self, indicator_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM indicators WHERE id = ?")?;
        stmt.execute(params![indicator_id])?;
        Ok(())
    }
}