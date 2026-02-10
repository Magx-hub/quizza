use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct CurriculumView {
    pub id: i64,
    pub curriculum_code: String,
    pub level: String,
    pub subject: String,
    pub strand: String,
    pub sub_strand: String,
    pub content_standard: String,
    pub indicator: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct SearchCurriculumParams {
    pub curriculum_code: Option<String>,
    pub level: Option<String>,
    pub subject: Option<String>,
    pub page: Option<u32>,
    pub page_size: Option<u32>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct CreateCurriculumParams {
    pub curriculum_code: String,
    pub level: String,
    pub subject: String,
    pub strand: String,
    pub sub_strand: String,
    pub content_standard: String,
    pub indicator: String,
}
