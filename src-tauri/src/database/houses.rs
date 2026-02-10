use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::house::House;

impl Database {
    pub fn create_house(&self, name: &str, color: &str) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "INSERT INTO houses (name, color, points) VALUES (?, ?, 0)",
        )?;
        let id = stmt.insert(params![name, color])?;
        Ok(id)
    }

    pub fn get_houses(&self) -> DbResult<Vec<House>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "SELECT id, name, color, points, created_at FROM houses ORDER BY name",
        )?;
        let rows = stmt.query_map([], |row| {
            Ok(House {
                id: row.get(0)?,
                name: row.get(1)?,
                color: row.get(2)?,
                points: row.get(3)?,
                created_at: row.get(4)?,
            })
        })?;
        let mut out = Vec::new();
        for row in rows {
            out.push(row?);
        }
        Ok(out)
    }

    pub fn get_house(&self, house_id: i64) -> DbResult<House> {
        let conn = self.get_connection()?;
        let house = conn.query_row(
            "SELECT id, name, color, points, created_at FROM houses WHERE id = ?",
            params![house_id],
            |row| {
                Ok(House {
                    id: row.get(0)?,
                    name: row.get(1)?,
                    color: row.get(2)?,
                    points: row.get(3)?,
                    created_at: row.get(4)?,
                })
            },
        )?;
        Ok(house)
    }

    pub fn update_house(&self, house_id: i64, name: &str, color: &str, points: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        conn.execute(
            "UPDATE houses SET name = ?, color = ?, points = ? WHERE id = ?",
            params![name, color, points, house_id],
        )?;
        Ok(())
    }

    pub fn delete_house(&self, house_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        conn.execute("DELETE FROM houses WHERE id = ?", params![house_id])?;
        Ok(())
    }
}
