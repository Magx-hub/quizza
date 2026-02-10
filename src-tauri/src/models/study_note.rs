use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StudyNote {
    pub id: i64,
    pub title: String,
    pub indicator_id: Option<i64>,
    pub content_standard_id: Option<i64>,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Slide {
    pub id: i64,
    pub note_id: i64,
    pub content: Option<String>,
    pub image_path: Option<String>,
    pub position: i32,
    pub is_flashcard: bool,
    pub flashcard_answer: Option<String>,
    pub linked_questions: Option<String>,
}

#[derive(Debug, Deserialize)]
pub struct CreateStudyNoteDto {
    pub title: String,
    pub indicator_id: Option<i64>,
    pub content_standard_id: Option<i64>,
}

#[derive(Debug, Deserialize)]
pub struct CreateSlideDto {
    pub note_id: i64,
    pub content: Option<String>,
    pub image_path: Option<String>,
    pub position: i32,
    pub is_flashcard: bool,
    pub flashcard_answer: Option<String>,
    pub linked_questions: Option<String>,
}
