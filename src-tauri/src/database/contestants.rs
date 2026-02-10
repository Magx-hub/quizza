use crate::database::{Database, DbResult};
use crate::models::contestant::Contestant;
use rusqlite::params;

impl Database {
    pub fn get_contestants(&self) -> DbResult<Vec<Contestant>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "SELECT id, name, level, house_id, created_at FROM contestants ORDER BY name",
        )?;

        let contestant_iter = stmt.query_map([], |row| {
            Ok(Contestant {
                id: row.get(0)?,
                name: row.get(1)?,
                level: row.get(2)?,
                house_id: row.get(3)?,
                created_at: row.get(4)?,
            })
        })?;

        let mut contestants = Vec::new();
        for contestant in contestant_iter {
            contestants.push(contestant?);
        }

        Ok(contestants)
    }

    pub fn create_contestant(&self, name: &str, level: &str, house_id: i64) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt =
            conn.prepare("INSERT INTO contestants (name, level, house_id) VALUES (?, ?, ?)")?;
        let id = stmt.insert(params![name, level, house_id])?;
        Ok(id)
    }

    pub fn update_contestant(
        &self,
        id: i64,
        name: &str,
        level: &str,
        house_id: i64,
    ) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt =
            conn.prepare("UPDATE contestants SET name = ?, level = ?, house_id = ? WHERE id = ?")?;
        stmt.execute(params![name, level, house_id, id])?;
        Ok(())
    }

    pub fn delete_contestant(&self, id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM contestants WHERE id = ?")?;
        stmt.execute(params![id])?;
        Ok(())
    }
}
