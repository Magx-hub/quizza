use rusqlite::params;
use crate::database::{Database, DbResult};
use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
pub struct DashboardStats {
    pub contestants: i64,
    pub questions: i64,
    pub quizzes: i64,
    pub classes: i64,
    pub students: i64,
    pub houses: i64,
}

#[derive(Debug, Clone, Serialize)]
pub struct RecentSession {
    pub id: i64,
    pub title: String,
    pub created_at: String,
}

impl Database {
    pub fn get_dashboard_stats(&self) -> DbResult<DashboardStats> {
        let conn = self.get_connection()?;

        let questions: i64 = conn.query_row("SELECT COUNT(*) FROM questions", [], |r| r.get(0))?;
        let quizzes: i64 = conn.query_row("SELECT COUNT(*) FROM exams", [], |r| r.get(0))?;
        let classes: i64 = conn.query_row("SELECT COUNT(*) FROM levels", [], |r| r.get(0))?;
        let students: i64 =
            conn.query_row("SELECT COUNT(*) FROM users WHERE role = 'student'", [], |r| r.get(0))?;
        let houses: i64 = conn
            .query_row("SELECT COUNT(*) FROM houses", [], |r| r.get(0))
            .unwrap_or(0);

        Ok(DashboardStats {
            contestants: 0,
            questions,
            quizzes,
            classes,
            students,
            houses,
        })
    }

    pub fn get_recent_sessions(&self, limit: i64) -> DbResult<Vec<RecentSession>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "SELECT id, title, created_at FROM exams ORDER BY created_at DESC LIMIT ?",
        )?;
        let rows = stmt.query_map(params![limit], |row| {
            Ok(RecentSession {
                id: row.get(0)?,
                title: row.get(1)?,
                created_at: row.get(2)?,
            })
        })?;
        let mut out = Vec::new();
        for row in rows {
            out.push(row?);
        }
        Ok(out)
    }
}
