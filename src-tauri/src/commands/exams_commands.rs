use tauri::State;
use crate::database::Database;
use crate::models::exam::Exam;

#[tauri::command]
pub async fn create_exam(db: State<'_, Database>, title: String, subject_id: i64, duration: i32, created_by: i64) -> Result<i64, String> {
    db.create_exam(&title, subject_id, duration, created_by)
        .map_err(|e| format!("Failed to create exam: {}", e))
}

#[tauri::command]
pub async fn get_exams(db: State<'_, Database>) -> Result<Vec<Exam>, String> {
    db.get_exams()
        .map_err(|e| format!("Failed to get exams: {}", e))
}

#[tauri::command]
pub async fn get_exams_by_subject(db: State<'_, Database>, subject_id: i64) -> Result<Vec<Exam>, String> {
    db.get_exams_by_subject(subject_id)
        .map_err(|e| format!("Failed to get exams by subject: {}", e))
}

#[tauri::command]
pub async fn get_exams_by_user(db: State<'_, Database>, user_id: i64) -> Result<Vec<Exam>, String> {
    db.get_exams_by_user(user_id)
        .map_err(|e| format!("Failed to get exams by user: {}", e))
}

#[tauri::command]
pub async fn get_exam(db: State<'_, Database>, exam_id: i64) -> Result<Exam, String> {
    db.get_exam(exam_id)
        .map_err(|e| format!("Failed to get exam: {}", e))
}

#[tauri::command]
pub async fn update_exam(db: State<'_, Database>, exam_id: i64, title: String, subject_id: i64, duration: i32) -> Result<(), String> {
    db.update_exam(exam_id, &title, subject_id, duration)
        .map_err(|e| format!("Failed to update exam: {}", e))
}

#[tauri::command]
pub async fn delete_exam(db: State<'_, Database>, exam_id: i64) -> Result<(), String> {
    db.delete_exam(exam_id)
        .map_err(|e| format!("Failed to delete exam: {}", e))
}