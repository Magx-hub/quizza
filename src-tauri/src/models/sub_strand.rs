use serde::{Serialize, Deserialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct SubStrand {
    pub id: i64,
    pub strand_id: i64,
    pub code: String,
    pub name: String,
}