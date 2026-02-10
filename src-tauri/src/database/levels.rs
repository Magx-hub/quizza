use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::level::Level;

impl Database {
    pub fn create_level(&self, name: &str) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("INSERT INTO levels (name) VALUES (?)")?;
        let result = stmt.insert(params![name])?;
        Ok(result)
    }

    pub fn get_levels(&self) -> DbResult<Vec<Level>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, name FROM levels ORDER BY id")?;
        let level_iter = stmt.query_map(params![], |row| {
            Ok(Level {
                id: row.get(0)?,
                name: row.get(1)?,
            })
        })?;

        let mut levels = Vec::new();
        for level in level_iter {
            levels.push(level?);
        }

        Ok(levels)
    }

    pub fn get_level(&self, level_id: i64) -> DbResult<Level> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, name FROM levels WHERE id = ?")?;
        let level = stmt.query_row(params![level_id], |row| {
            Ok(Level {
                id: row.get(0)?,
                name: row.get(1)?,
            })
        })?;

        Ok(level)
    }

    pub fn update_level(&self, level_id: i64, name: &str) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE levels SET name = ? WHERE id = ?")?;
        stmt.execute(params![name, level_id])?;
        Ok(())
    }

    pub fn delete_level(&self, level_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM levels WHERE id = ?")?;
        stmt.execute(params![level_id])?;
        Ok(())
    }
}