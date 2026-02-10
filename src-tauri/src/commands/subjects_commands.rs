use tauri::State;
use crate::database::Database;
use crate::models::subject::Subject;

#[tauri::command]
pub async fn create_subject(db: State<'_, Database>, level_id: i64, name: String) -> Result<i64, String> {
    db.create_subject(level_id, &name)
        .map_err(|e| format!("Failed to create subject: {}", e))
}

#[tauri::command]
pub async fn get_subjects(db: State<'_, Database>) -> Result<Vec<Subject>, String> {
    db.get_subjects()
        .map_err(|e| format!("Failed to get subjects: {}", e))
}

#[tauri::command]
pub async fn get_subjects_by_level(db: State<'_, Database>, level_id: i64) -> Result<Vec<Subject>, String> {
    db.get_subjects_by_level(level_id)
        .map_err(|e| format!("Failed to get subjects by level: {}", e))
}

#[tauri::command]
pub async fn get_subject(db: State<'_, Database>, subject_id: i64) -> Result<Subject, String> {
    db.get_subject(subject_id)
        .map_err(|e| format!("Failed to get subject: {}", e))
}

#[tauri::command]
pub async fn update_subject(db: State<'_, Database>, subject_id: i64, level_id: i64, name: String) -> Result<(), String> {
    db.update_subject(subject_id, level_id, &name)
        .map_err(|e| format!("Failed to update subject: {}", e))
}

#[tauri::command]
pub async fn delete_subject(db: State<'_, Database>, subject_id: i64) -> Result<(), String> {
    db.delete_subject(subject_id)
        .map_err(|e| format!("Failed to delete subject: {}", e))
}