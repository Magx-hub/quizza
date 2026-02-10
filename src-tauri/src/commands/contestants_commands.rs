use tauri::State;
use crate::database::Database;
use crate::models::contestant::{Contestant, CreateContestantDto};

#[tauri::command]
pub async fn get_contestants(db: State<'_, Database>) -> Result<Vec<Contestant>, String> {
    db.get_contestants()
        .map_err(|e| format!("Failed to fetch contestants: {}", e))
}

#[tauri::command]
pub async fn create_contestant(
    db: State<'_, Database>,
    contestant: CreateContestantDto
) -> Result<i64, String> {
    db.create_contestant(&contestant.name, &contestant.level, contestant.house_id)
        .map_err(|e| format!("Failed to create contestant: {}", e))
}

#[tauri::command]
pub async fn update_contestant(
    db: State<'_, Database>,
    contestant_id: i64,
    contestant: CreateContestantDto
) -> Result<(), String> {
    db.update_contestant(contestant_id, &contestant.name, &contestant.level, contestant.house_id)
        .map_err(|e| format!("Failed to update contestant: {}", e))
}

#[tauri::command]
pub async fn delete_contestant(db: State<'_, Database>, contestant_id: i64) -> Result<(), String> {
    db.delete_contestant(contestant_id)
        .map_err(|e| format!("Failed to delete contestant: {}", e))
}
