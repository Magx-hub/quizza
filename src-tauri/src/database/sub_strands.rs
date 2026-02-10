use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::sub_strand::SubStrand;

impl Database {
    pub fn create_sub_strand(&self, strand_id: i64, code: &str, name: &str) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("INSERT INTO sub_strands (strand_id, code, name) VALUES (?, ?, ?)")?;
        let result = stmt.insert(params![strand_id, code, name])?;
        Ok(result)
    }

    pub fn get_sub_strands(&self) -> DbResult<Vec<SubStrand>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, strand_id, code, name FROM sub_strands ORDER BY id")?;
        let sub_strand_iter = stmt.query_map(params![], |row| {
            Ok(SubStrand {
                id: row.get(0)?,
                strand_id: row.get(1)?,
                code: row.get(2)?,
                name: row.get(3)?,
            })
        })?;

        let mut sub_strands = Vec::new();
        for sub_strand in sub_strand_iter {
            sub_strands.push(sub_strand?);
        }

        Ok(sub_strands)
    }

    pub fn get_sub_strands_by_strand(&self, strand_id: i64) -> DbResult<Vec<SubStrand>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, strand_id, code, name FROM sub_strands WHERE strand_id = ? ORDER BY id")?;
        let sub_strand_iter = stmt.query_map(params![strand_id], |row| {
            Ok(SubStrand {
                id: row.get(0)?,
                strand_id: row.get(1)?,
                code: row.get(2)?,
                name: row.get(3)?,
            })
        })?;

        let mut sub_strands = Vec::new();
        for sub_strand in sub_strand_iter {
            sub_strands.push(sub_strand?);
        }

        Ok(sub_strands)
    }

    pub fn get_sub_strand(&self, sub_strand_id: i64) -> DbResult<SubStrand> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, strand_id, code, name FROM sub_strands WHERE id = ?")?;
        let sub_strand = stmt.query_row(params![sub_strand_id], |row| {
            Ok(SubStrand {
                id: row.get(0)?,
                strand_id: row.get(1)?,
                code: row.get(2)?,
                name: row.get(3)?,
            })
        })?;

        Ok(sub_strand)
    }

    pub fn update_sub_strand(&self, sub_strand_id: i64, strand_id: i64, code: &str, name: &str) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE sub_strands SET strand_id = ?, code = ?, name = ? WHERE id = ?")?;
        stmt.execute(params![strand_id, code, name, sub_strand_id])?;
        Ok(())
    }

    pub fn delete_sub_strand(&self, sub_strand_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM sub_strands WHERE id = ?")?;
        stmt.execute(params![sub_strand_id])?;
        Ok(())
    }
}