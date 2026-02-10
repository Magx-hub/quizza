use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::question_indicator::QuestionIndicator;

impl Database {
    pub fn create_question_indicator(&self, question_id: i64, indicator_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)")?;
        stmt.execute(params![question_id, indicator_id])?;
        Ok(())
    }

    pub fn get_question_indicators(&self) -> DbResult<Vec<QuestionIndicator>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT question_id, indicator_id FROM question_indicators")?;
        let qi_iter = stmt.query_map(params![], |row| {
            Ok(QuestionIndicator {
                question_id: row.get(0)?,
                indicator_id: row.get(1)?,
            })
        })?;

        let mut question_indicators = Vec::new();
        for qi in qi_iter {
            question_indicators.push(qi?);
        }

        Ok(question_indicators)
    }

    pub fn get_question_indicators_by_question(&self, question_id: i64) -> DbResult<Vec<QuestionIndicator>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT question_id, indicator_id FROM question_indicators WHERE question_id = ?")?;
        let qi_iter = stmt.query_map(params![question_id], |row| {
            Ok(QuestionIndicator {
                question_id: row.get(0)?,
                indicator_id: row.get(1)?,
            })
        })?;

        let mut question_indicators = Vec::new();
        for qi in qi_iter {
            question_indicators.push(qi?);
        }

        Ok(question_indicators)
    }

    pub fn get_question_indicators_by_indicator(&self, indicator_id: i64) -> DbResult<Vec<QuestionIndicator>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT question_id, indicator_id FROM question_indicators WHERE indicator_id = ?")?;
        let qi_iter = stmt.query_map(params![indicator_id], |row| {
            Ok(QuestionIndicator {
                question_id: row.get(0)?,
                indicator_id: row.get(1)?,
            })
        })?;

        let mut question_indicators = Vec::new();
        for qi in qi_iter {
            question_indicators.push(qi?);
        }

        Ok(question_indicators)
    }

    pub fn delete_question_indicator(&self, question_id: i64, indicator_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM question_indicators WHERE question_id = ? AND indicator_id = ?")?;
        stmt.execute(params![question_id, indicator_id])?;
        Ok(())
    }

    pub fn delete_question_indicators_by_question(&self, question_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM question_indicators WHERE question_id = ?")?;
        stmt.execute(params![question_id])?;
        Ok(())
    }

    pub fn delete_question_indicators_by_indicator(&self, indicator_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM question_indicators WHERE indicator_id = ?")?;
        stmt.execute(params![indicator_id])?;
        Ok(())
    }
}