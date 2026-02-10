use crate::models::question::Question;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct Exam {
    pub id: i64,
    pub title: String,
    pub subject_id: i64,
    pub duration: i32,
    pub total_marks: Option<i32>,
    pub instructions: Option<String>,
    pub status: String,
    pub created_by: i64,
    pub created_at: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct ExamWithQuestions {
    pub exam: Exam,
    pub questions: Vec<Question>,
}
