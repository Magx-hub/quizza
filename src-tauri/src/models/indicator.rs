use serde::{Serialize, Deserialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct Indicator {
    pub id: i64,
    pub content_standard_id: i64,
    pub code: String,
    pub description: String,
}