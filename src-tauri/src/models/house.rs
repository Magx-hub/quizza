use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct House {
    pub id: i64,
    pub name: String,
    pub color: String,
    pub points: i64,
    pub created_at: String,
}
