use crate::database::{Database, DbResult};
use crate::models::study_note::{Slide, StudyNote};
use rusqlite::params;

impl Database {
    pub fn create_study_note(
        &self,
        title: &str,
        indicator_id: Option<i64>,
        content_standard_id: Option<i64>,
    ) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "INSERT INTO study_notes (title, indicator_id, content_standard_id) VALUES (?, ?, ?)",
        )?;
        let id = stmt.insert(params![title, indicator_id, content_standard_id])?;
        Ok(id)
    }

    pub fn get_study_note(&self, id: i64) -> DbResult<StudyNote> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "SELECT id, title, indicator_id, content_standard_id, created_at FROM study_notes WHERE id = ?"
        )?;
        stmt.query_row(params![id], |row| {
            Ok(StudyNote {
                id: row.get(0)?,
                title: row.get(1)?,
                indicator_id: row.get(2)?,
                content_standard_id: row.get(3)?,
                created_at: row.get(4)?,
            })
        })
        .map_err(Into::into)
    }

    pub fn get_all_study_notes(&self) -> DbResult<Vec<StudyNote>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "SELECT id, title, indicator_id, content_standard_id, created_at FROM study_notes ORDER BY created_at DESC"
        )?;
        let note_iter = stmt.query_map([], |row| {
            Ok(StudyNote {
                id: row.get(0)?,
                title: row.get(1)?,
                indicator_id: row.get(2)?,
                content_standard_id: row.get(3)?,
                created_at: row.get(4)?,
            })
        })?;

        let mut notes = Vec::new();
        for note in note_iter {
            notes.push(note?);
        }
        Ok(notes)
    }

    pub fn update_study_note(
        &self,
        id: i64,
        title: &str,
        indicator_id: Option<i64>,
        content_standard_id: Option<i64>,
    ) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "UPDATE study_notes SET title = ?, indicator_id = ?, content_standard_id = ? WHERE id = ?"
        )?;
        stmt.execute(params![title, indicator_id, content_standard_id, id])?;
        Ok(())
    }

    pub fn delete_study_note(&self, id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        conn.execute("DELETE FROM study_notes WHERE id = ?", params![id])?;
        Ok(())
    }

    // Slide Operations
    pub fn create_slide(
        &self,
        note_id: i64,
        content: Option<String>,
        image_path: Option<String>,
        position: i32,
        is_flashcard: bool,
        flashcard_answer: Option<String>,
        linked_questions: Option<String>,
    ) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "INSERT INTO slides (note_id, content, image_path, position, is_flashcard, flashcard_answer, linked_questions) VALUES (?, ?, ?, ?, ?, ?, ?)",
        )?;
        let id = stmt.insert(params![
            note_id,
            content,
            image_path,
            position,
            is_flashcard,
            flashcard_answer,
            linked_questions
        ])?;
        Ok(id)
    }

    pub fn get_slides_by_note(&self, note_id: i64) -> DbResult<Vec<Slide>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "SELECT id, note_id, content, image_path, position, is_flashcard, flashcard_answer, linked_questions FROM slides WHERE note_id = ? ORDER BY position ASC"
        )?;
        let slide_iter = stmt.query_map(params![note_id], |row| {
            Ok(Slide {
                id: row.get(0)?,
                note_id: row.get(1)?,
                content: row.get(2)?,
                image_path: row.get(3)?,
                position: row.get(4)?,
                is_flashcard: row.get(5)?,
                flashcard_answer: row.get(6)?,
                linked_questions: row.get(7)?,
            })
        })?;

        let mut slides = Vec::new();
        for slide in slide_iter {
            slides.push(slide?);
        }
        Ok(slides)
    }

    pub fn update_slide(
        &self,
        id: i64,
        content: Option<String>,
        image_path: Option<String>,
        position: i32,
        is_flashcard: bool,
        flashcard_answer: Option<String>,
        linked_questions: Option<String>,
    ) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn
            .prepare("UPDATE slides SET content = ?, image_path = ?, position = ?, is_flashcard = ?, flashcard_answer = ?, linked_questions = ? WHERE id = ?")?;
        stmt.execute(params![
            content,
            image_path,
            position,
            is_flashcard,
            flashcard_answer,
            linked_questions,
            id
        ])?;
        Ok(())
    }

    pub fn delete_slide(&self, id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        conn.execute("DELETE FROM slides WHERE id = ?", params![id])?;
        Ok(())
    }
}
