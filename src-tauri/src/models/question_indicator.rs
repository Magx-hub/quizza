use serde::{Serialize, Deserialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct QuestionIndicator {
    pub question_id: i64,
    pub indicator_id: i64,
}