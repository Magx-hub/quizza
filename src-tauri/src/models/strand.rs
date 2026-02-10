use serde::{Serialize, Deserialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct Strand {
    pub id: i64,
    pub subject_id: i64,
    pub code: String,
    pub name: String,
}