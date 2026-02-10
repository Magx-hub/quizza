use tauri::State;
use crate::database::Database;
use crate::models::question_indicator::QuestionIndicator;

#[tauri::command]
pub async fn create_question_indicator(db: State<'_, Database>, question_id: i64, indicator_id: i64) -> Result<(), String> {
    db.create_question_indicator(question_id, indicator_id)
        .map_err(|e| format!("Failed to create question indicator: {}", e))
}

#[tauri::command]
pub async fn get_question_indicators(db: State<'_, Database>) -> Result<Vec<QuestionIndicator>, String> {
    db.get_question_indicators()
        .map_err(|e| format!("Failed to get question indicators: {}", e))
}

#[tauri::command]
pub async fn get_question_indicators_by_question(db: State<'_, Database>, question_id: i64) -> Result<Vec<QuestionIndicator>, String> {
    db.get_question_indicators_by_question(question_id)
        .map_err(|e| format!("Failed to get question indicators by question: {}", e))
}

#[tauri::command]
pub async fn get_question_indicators_by_indicator(db: State<'_, Database>, indicator_id: i64) -> Result<Vec<QuestionIndicator>, String> {
    db.get_question_indicators_by_indicator(indicator_id)
        .map_err(|e| format!("Failed to get question indicators by indicator: {}", e))
}

#[tauri::command]
pub async fn delete_question_indicator(db: State<'_, Database>, question_id: i64, indicator_id: i64) -> Result<(), String> {
    db.delete_question_indicator(question_id, indicator_id)
        .map_err(|e| format!("Failed to delete question indicator: {}", e))
}

#[tauri::command]
pub async fn delete_question_indicators_by_question(db: State<'_, Database>, question_id: i64) -> Result<(), String> {
    db.delete_question_indicators_by_question(question_id)
        .map_err(|e| format!("Failed to delete question indicators by question: {}", e))
}

#[tauri::command]
pub async fn delete_question_indicators_by_indicator(db: State<'_, Database>, indicator_id: i64) -> Result<(), String> {
    db.delete_question_indicators_by_indicator(indicator_id)
        .map_err(|e| format!("Failed to delete question indicators by indicator: {}", e))
}