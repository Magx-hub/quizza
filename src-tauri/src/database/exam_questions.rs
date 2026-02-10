use crate::database::{Database, DbResult};
use crate::models::exam_question::ExamQuestion;
use rusqlite::params;

impl Database {
    pub fn create_exam_question(
        &self,
        exam_id: i64,
        question_id: i64,
        position: i32,
    ) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "INSERT INTO exam_questions (exam_id, question_id, position) VALUES (?, ?, ?)",
        )?;
        stmt.execute(params![exam_id, question_id, position])?;
        Ok(())
    }

    pub fn add_questions_to_exam_bulk(&self, exam_id: i64, question_ids: Vec<i64>) -> DbResult<()> {
        let conn = self.get_connection()?;

        // Get the current max position for this exam
        let max_position: i32 = conn.query_row(
            "SELECT COALESCE(MAX(position), 0) FROM exam_questions WHERE exam_id = ?",
            params![exam_id],
            |row| row.get(0),
        )?;

        // Insert each question with auto-incremented position
        let mut stmt = conn.prepare(
            "INSERT INTO exam_questions (exam_id, question_id, position) VALUES (?, ?, ?)",
        )?;
        for (i, question_id) in question_ids.iter().enumerate() {
            let position = max_position + (i as i32) + 1;
            stmt.execute(params![exam_id, question_id, position])?;
        }

        Ok(())
    }

    pub fn get_exam_questions(&self) -> DbResult<Vec<ExamQuestion>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT exam_id, question_id, position FROM exam_questions")?;
        let eq_iter = stmt.query_map(params![], |row| {
            Ok(ExamQuestion {
                exam_id: row.get(0)?,
                question_id: row.get(1)?,
                position: row.get(2)?,
            })
        })?;

        let mut exam_questions = Vec::new();
        for eq in eq_iter {
            exam_questions.push(eq?);
        }

        Ok(exam_questions)
    }

    pub fn get_exam_questions_by_exam(&self, exam_id: i64) -> DbResult<Vec<ExamQuestion>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT exam_id, question_id, position FROM exam_questions WHERE exam_id = ? ORDER BY position")?;
        let eq_iter = stmt.query_map(params![exam_id], |row| {
            Ok(ExamQuestion {
                exam_id: row.get(0)?,
                question_id: row.get(1)?,
                position: row.get(2)?,
            })
        })?;

        let mut exam_questions = Vec::new();
        for eq in eq_iter {
            exam_questions.push(eq?);
        }

        Ok(exam_questions)
    }

    pub fn get_exam_questions_by_question(&self, question_id: i64) -> DbResult<Vec<ExamQuestion>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "SELECT exam_id, question_id, position FROM exam_questions WHERE question_id = ?",
        )?;
        let eq_iter = stmt.query_map(params![question_id], |row| {
            Ok(ExamQuestion {
                exam_id: row.get(0)?,
                question_id: row.get(1)?,
                position: row.get(2)?,
            })
        })?;

        let mut exam_questions = Vec::new();
        for eq in eq_iter {
            exam_questions.push(eq?);
        }

        Ok(exam_questions)
    }

    pub fn update_exam_question_position(
        &self,
        exam_id: i64,
        question_id: i64,
        position: i32,
    ) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "UPDATE exam_questions SET position = ? WHERE exam_id = ? AND question_id = ?",
        )?;
        stmt.execute(params![position, exam_id, question_id])?;
        Ok(())
    }

    pub fn delete_exam_question(&self, exam_id: i64, question_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt =
            conn.prepare("DELETE FROM exam_questions WHERE exam_id = ? AND question_id = ?")?;
        stmt.execute(params![exam_id, question_id])?;
        Ok(())
    }

    pub fn delete_exam_questions_by_exam(&self, exam_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM exam_questions WHERE exam_id = ?")?;
        stmt.execute(params![exam_id])?;
        Ok(())
    }

    pub fn delete_exam_questions_by_question(&self, question_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM exam_questions WHERE question_id = ?")?;
        stmt.execute(params![question_id])?;
        Ok(())
    }

    pub fn reorder_exam_questions(&self, exam_id: i64, orders: Vec<(i64, i32)>) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "UPDATE exam_questions SET position = ? WHERE exam_id = ? AND question_id = ?",
        )?;
        for (question_id, position) in orders {
            stmt.execute(params![position, exam_id, question_id])?;
        }
        Ok(())
    }
}
