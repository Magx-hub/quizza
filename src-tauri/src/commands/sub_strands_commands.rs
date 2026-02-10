use tauri::State;
use crate::database::Database;
use crate::models::sub_strand::SubStrand;

#[tauri::command]
pub async fn create_sub_strand(db: State<'_, Database>, strand_id: i64, code: String, name: String) -> Result<i64, String> {
    db.create_sub_strand(strand_id, &code, &name)
        .map_err(|e| format!("Failed to create sub-strand: {}", e))
}

#[tauri::command]
pub async fn get_sub_strands(db: State<'_, Database>) -> Result<Vec<SubStrand>, String> {
    db.get_sub_strands()
        .map_err(|e| format!("Failed to get sub-strands: {}", e))
}

#[tauri::command]
pub async fn get_sub_strands_by_strand(db: State<'_, Database>, strand_id: i64) -> Result<Vec<SubStrand>, String> {
    db.get_sub_strands_by_strand(strand_id)
        .map_err(|e| format!("Failed to get sub-strands by strand: {}", e))
}

#[tauri::command]
pub async fn get_sub_strand(db: State<'_, Database>, sub_strand_id: i64) -> Result<SubStrand, String> {
    db.get_sub_strand(sub_strand_id)
        .map_err(|e| format!("Failed to get sub-strand: {}", e))
}

#[tauri::command]
pub async fn update_sub_strand(db: State<'_, Database>, sub_strand_id: i64, strand_id: i64, code: String, name: String) -> Result<(), String> {
    db.update_sub_strand(sub_strand_id, strand_id, &code, &name)
        .map_err(|e| format!("Failed to update sub-strand: {}", e))
}

#[tauri::command]
pub async fn delete_sub_strand(db: State<'_, Database>, sub_strand_id: i64) -> Result<(), String> {
    db.delete_sub_strand(sub_strand_id)
        .map_err(|e| format!("Failed to delete sub-strand: {}", e))
}