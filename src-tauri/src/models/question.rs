use crate::models::option_item::OptionItem;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct Question {
    pub id: i64,
    pub qtype: String,
    pub text: String,
    pub difficulty: Option<String>,
    pub marks: i32,
    pub created_by: i64,
    pub curriculum_code: Option<String>,
    pub subject: Option<String>,
    pub strand: Option<String>,
    pub sub_strand: Option<String>,
    pub content_standard: Option<String>,
    pub indicator: Option<String>,
    pub options: Option<Vec<OptionItem>>,
    pub correct_answer: Option<i32>,
    pub image_path: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct CreateQuestionDto {
    pub qtype: String,
    pub text: String,
    pub difficulty: Option<String>,
    pub marks: i32,
    pub created_by: i64,
    pub curriculum_code: Option<String>,
    pub subject: Option<String>,
    pub strand: Option<String>,
    pub sub_strand: Option<String>,
    pub content_standard: Option<String>,
    pub indicator: Option<String>,
    pub indicator_id: Option<i64>,
    pub options: Vec<String>,
    pub correct_answer: i32,
    pub image_path: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct PaginatedQuestions {
    pub questions: Vec<Question>,
    pub total: i64,
}
