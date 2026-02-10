use tauri::State;
use crate::database::Database;
use crate::models::content_standard::ContentStandard;

#[tauri::command]
pub async fn create_content_standard(db: State<'_, Database>, sub_strand_id: i64, code: String, description: String) -> Result<i64, String> {
    db.create_content_standard(sub_strand_id, &code, &description)
        .map_err(|e| format!("Failed to create content standard: {}", e))
}

#[tauri::command]
pub async fn get_content_standards(db: State<'_, Database>) -> Result<Vec<ContentStandard>, String> {
    db.get_content_standards()
        .map_err(|e| format!("Failed to get content standards: {}", e))
}

#[tauri::command]
pub async fn get_content_standards_by_sub_strand(db: State<'_, Database>, sub_strand_id: i64) -> Result<Vec<ContentStandard>, String> {
    db.get_content_standards_by_sub_strand(sub_strand_id)
        .map_err(|e| format!("Failed to get content standards by sub-strand: {}", e))
}

#[tauri::command]
pub async fn get_content_standard(db: State<'_, Database>, content_standard_id: i64) -> Result<ContentStandard, String> {
    db.get_content_standard(content_standard_id)
        .map_err(|e| format!("Failed to get content standard: {}", e))
}

#[tauri::command]
pub async fn update_content_standard(db: State<'_, Database>, content_standard_id: i64, sub_strand_id: i64, code: String, description: String) -> Result<(), String> {
    db.update_content_standard(content_standard_id, sub_strand_id, &code, &description)
        .map_err(|e| format!("Failed to update content standard: {}", e))
}

#[tauri::command]
pub async fn delete_content_standard(db: State<'_, Database>, content_standard_id: i64) -> Result<(), String> {
    db.delete_content_standard(content_standard_id)
        .map_err(|e| format!("Failed to delete content standard: {}", e))
}