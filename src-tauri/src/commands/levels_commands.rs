use tauri::State;
use crate::database::Database;
use crate::models::level::Level;

#[tauri::command]
pub async fn create_level(db: State<'_, Database>, name: String) -> Result<i64, String> {
    db.create_level(&name)
        .map_err(|e| format!("Failed to create level: {}", e))
}

#[tauri::command]
pub async fn get_levels(db: State<'_, Database>) -> Result<Vec<Level>, String> {
    db.get_levels()
        .map_err(|e| format!("Failed to get levels: {}", e))
}

#[tauri::command]
pub async fn get_level(db: State<'_, Database>, level_id: i64) -> Result<Level, String> {
    db.get_level(level_id)
        .map_err(|e| format!("Failed to get level: {}", e))
}

#[tauri::command]
pub async fn update_level(db: State<'_, Database>, level_id: i64, name: String) -> Result<(), String> {
    db.update_level(level_id, &name)
        .map_err(|e| format!("Failed to update level: {}", e))
}

#[tauri::command]
pub async fn delete_level(db: State<'_, Database>, level_id: i64) -> Result<(), String> {
    db.delete_level(level_id)
        .map_err(|e| format!("Failed to delete level: {}", e))
}