use tauri::State;
use crate::database::Database;
use crate::models::strand::Strand;

#[tauri::command]
pub async fn create_strand(db: State<'_, Database>, subject_id: i64, code: String, name: String) -> Result<i64, String> {
    db.create_strand(subject_id, &code, &name)
        .map_err(|e| format!("Failed to create strand: {}", e))
}

#[tauri::command]
pub async fn get_strands(db: State<'_, Database>) -> Result<Vec<Strand>, String> {
    db.get_strands()
        .map_err(|e| format!("Failed to get strands: {}", e))
}

#[tauri::command]
pub async fn get_strands_by_subject(db: State<'_, Database>, subject_id: i64) -> Result<Vec<Strand>, String> {
    db.get_strands_by_subject(subject_id)
        .map_err(|e| format!("Failed to get strands by subject: {}", e))
}

#[tauri::command]
pub async fn get_strand(db: State<'_, Database>, strand_id: i64) -> Result<Strand, String> {
    db.get_strand(strand_id)
        .map_err(|e| format!("Failed to get strand: {}", e))
}

#[tauri::command]
pub async fn update_strand(db: State<'_, Database>, strand_id: i64, subject_id: i64, code: String, name: String) -> Result<(), String> {
    db.update_strand(strand_id, subject_id, &code, &name)
        .map_err(|e| format!("Failed to update strand: {}", e))
}

#[tauri::command]
pub async fn delete_strand(db: State<'_, Database>, strand_id: i64) -> Result<(), String> {
    db.delete_strand(strand_id)
        .map_err(|e| format!("Failed to delete strand: {}", e))
}