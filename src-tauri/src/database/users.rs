use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::user::User;

impl Database {
    pub fn create_user(&self, name: &str, email: &str, password_hash: &str, role: &str) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)")?;
        let result = stmt.insert(params![name, email, password_hash, role])?;
        Ok(result)
    }

    pub fn get_users(&self) -> DbResult<Vec<User>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, name, email, password_hash, role, created_at FROM users ORDER BY id")?;
        let user_iter = stmt.query_map(params![], |row| {
            Ok(User {
                id: row.get(0)?,
                name: row.get(1)?,
                email: row.get(2)?,
                password_hash: row.get(3)?,
                role: row.get(4)?,
                created_at: row.get(5)?,
            })
        })?;

        let mut users = Vec::new();
        for user in user_iter {
            users.push(user?);
        }

        Ok(users)
    }

    pub fn get_users_by_role(&self, role: &str) -> DbResult<Vec<User>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, name, email, password_hash, role, created_at FROM users WHERE role = ? ORDER BY id")?;
        let user_iter = stmt.query_map(params![role], |row| {
            Ok(User {
                id: row.get(0)?,
                name: row.get(1)?,
                email: row.get(2)?,
                password_hash: row.get(3)?,
                role: row.get(4)?,
                created_at: row.get(5)?,
            })
        })?;

        let mut users = Vec::new();
        for user in user_iter {
            users.push(user?);
        }

        Ok(users)
    }

    pub fn get_user(&self, user_id: i64) -> DbResult<User> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, name, email, password_hash, role, created_at FROM users WHERE id = ?")?;
        let user = stmt.query_row(params![user_id], |row| {
            Ok(User {
                id: row.get(0)?,
                name: row.get(1)?,
                email: row.get(2)?,
                password_hash: row.get(3)?,
                role: row.get(4)?,
                created_at: row.get(5)?,
            })
        })?;

        Ok(user)
    }

    pub fn get_user_by_email(&self, email: &str) -> DbResult<User> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, name, email, password_hash, role, created_at FROM users WHERE email = ?")?;
        let user = stmt.query_row(params![email], |row| {
            Ok(User {
                id: row.get(0)?,
                name: row.get(1)?,
                email: row.get(2)?,
                password_hash: row.get(3)?,
                role: row.get(4)?,
                created_at: row.get(5)?,
            })
        })?;

        Ok(user)
    }

    pub fn update_user(&self, user_id: i64, name: &str, email: &str, role: &str) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?")?;
        stmt.execute(params![name, email, role, user_id])?;
        Ok(())
    }

    pub fn update_user_password(&self, user_id: i64, password_hash: &str) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE users SET password_hash = ? WHERE id = ?")?;
        stmt.execute(params![password_hash, user_id])?;
        Ok(())
    }

    pub fn delete_user(&self, user_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM users WHERE id = ?")?;
        stmt.execute(params![user_id])?;
        Ok(())
    }
}