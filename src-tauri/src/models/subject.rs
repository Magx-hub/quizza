use serde::{Serialize, Deserialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct Subject {
    pub id: i64,
    pub level_id: i64,
    pub name: String,
}