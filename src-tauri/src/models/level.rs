use serde::{Serialize, Deserialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct Level {
    pub id: i64,
    pub name: String,
}