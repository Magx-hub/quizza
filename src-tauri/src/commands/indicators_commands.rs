use tauri::State;
use crate::database::Database;
use crate::models::indicator::Indicator;

#[tauri::command]
pub async fn create_indicator(db: State<'_, Database>, content_standard_id: i64, code: String, description: String) -> Result<i64, String> {
    db.create_indicator(content_standard_id, &code, &description)
        .map_err(|e| format!("Failed to create indicator: {}", e))
}

#[tauri::command]
pub async fn get_indicators(db: State<'_, Database>) -> Result<Vec<Indicator>, String> {
    db.get_indicators()
        .map_err(|e| format!("Failed to get indicators: {}", e))
}

#[tauri::command]
pub async fn get_indicators_by_content_standard(db: State<'_, Database>, content_standard_id: i64) -> Result<Vec<Indicator>, String> {
    db.get_indicators_by_content_standard(content_standard_id)
        .map_err(|e| format!("Failed to get indicators by content standard: {}", e))
}

#[tauri::command]
pub async fn get_indicator(db: State<'_, Database>, indicator_id: i64) -> Result<Indicator, String> {
    db.get_indicator(indicator_id)
        .map_err(|e| format!("Failed to get indicator: {}", e))
}

#[tauri::command]
pub async fn update_indicator(db: State<'_, Database>, indicator_id: i64, content_standard_id: i64, code: String, description: String) -> Result<(), String> {
    db.update_indicator(indicator_id, content_standard_id, &code, &description)
        .map_err(|e| format!("Failed to update indicator: {}", e))
}

#[tauri::command]
pub async fn delete_indicator(db: State<'_, Database>, indicator_id: i64) -> Result<(), String> {
    db.delete_indicator(indicator_id)
        .map_err(|e| format!("Failed to delete indicator: {}", e))
}