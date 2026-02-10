use serde::{Serialize, Deserialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct ExamQuestion {
    pub exam_id: i64,
    pub question_id: i64,
    pub position: i32,
}