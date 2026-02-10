use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::option_item::OptionItem;

impl Database {
    pub fn create_option_item(&self, question_id: i64, label: &str, text: &str, is_correct: bool) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, ?, ?, ?)")?;
        let result = stmt.insert(params![question_id, label, text, is_correct])?;
        Ok(result)
    }

    pub fn get_option_items(&self) -> DbResult<Vec<OptionItem>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, question_id, label, text, is_correct FROM options ORDER BY id")?;
        let option_item_iter = stmt.query_map(params![], |row| {
            Ok(OptionItem {
                id: row.get(0)?,
                question_id: row.get(1)?,
                label: row.get(2)?,
                text: row.get(3)?,
                is_correct: row.get(4)?,
            })
        })?;

        let mut option_items = Vec::new();
        for option_item in option_item_iter {
            option_items.push(option_item?);
        }

        Ok(option_items)
    }

    pub fn get_option_items_by_question(&self, question_id: i64) -> DbResult<Vec<OptionItem>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, question_id, label, text, is_correct FROM options WHERE question_id = ? ORDER BY id")?;
        let option_item_iter = stmt.query_map(params![question_id], |row| {
            Ok(OptionItem {
                id: row.get(0)?,
                question_id: row.get(1)?,
                label: row.get(2)?,
                text: row.get(3)?,
                is_correct: row.get(4)?,
            })
        })?;

        let mut option_items = Vec::new();
        for option_item in option_item_iter {
            option_items.push(option_item?);
        }

        Ok(option_items)
    }

    pub fn get_option_item(&self, option_item_id: i64) -> DbResult<OptionItem> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, question_id, label, text, is_correct FROM options WHERE id = ?")?;
        let option_item = stmt.query_row(params![option_item_id], |row| {
            Ok(OptionItem {
                id: row.get(0)?,
                question_id: row.get(1)?,
                label: row.get(2)?,
                text: row.get(3)?,
                is_correct: row.get(4)?,
            })
        })?;

        Ok(option_item)
    }

    pub fn update_option_item(&self, option_item_id: i64, question_id: i64, label: &str, text: &str, is_correct: bool) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE options SET question_id = ?, label = ?, text = ?, is_correct = ? WHERE id = ?")?;
        stmt.execute(params![question_id, label, text, is_correct, option_item_id])?;
        Ok(())
    }

    pub fn delete_option_item(&self, option_item_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM options WHERE id = ?")?;
        stmt.execute(params![option_item_id])?;
        Ok(())
    }
}