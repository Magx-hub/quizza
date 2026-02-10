use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Contestant {
    pub id: i64,
    pub name: String,
    pub level: String,
    pub house_id: i64,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CreateContestantDto {
    pub name: String,
    pub level: String,
    pub house_id: i64,
}
