use serde::{Serialize, Deserialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct ContentStandard {
    pub id: i64,
    pub sub_strand_id: i64,
    pub code: String,
    pub description: String,
}