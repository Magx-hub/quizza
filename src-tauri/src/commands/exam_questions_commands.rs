use tauri::State;
use crate::database::Database;
use crate::models::exam_question::ExamQuestion;

#[tauri::command]
pub async fn create_exam_question(db: State<'_, Database>, exam_id: i64, question_id: i64, position: i32) -> Result<(), String> {
    db.create_exam_question(exam_id, question_id, position)
        .map_err(|e| format!("Failed to create exam question: {}", e))
}

#[tauri::command]
pub async fn get_exam_questions(db: State<'_, Database>) -> Result<Vec<ExamQuestion>, String> {
    db.get_exam_questions()
        .map_err(|e| format!("Failed to get exam questions: {}", e))
}

#[tauri::command]
pub async fn get_exam_questions_by_exam(db: State<'_, Database>, exam_id: i64) -> Result<Vec<ExamQuestion>, String> {
    db.get_exam_questions_by_exam(exam_id)
        .map_err(|e| format!("Failed to get exam questions by exam: {}", e))
}

#[tauri::command]
pub async fn get_exam_questions_by_question(db: State<'_, Database>, question_id: i64) -> Result<Vec<ExamQuestion>, String> {
    db.get_exam_questions_by_question(question_id)
        .map_err(|e| format!("Failed to get exam questions by question: {}", e))
}

#[tauri::command]
pub async fn update_exam_question_position(db: State<'_, Database>, exam_id: i64, question_id: i64, position: i32) -> Result<(), String> {
    db.update_exam_question_position(exam_id, question_id, position)
        .map_err(|e| format!("Failed to update exam question position: {}", e))
}

#[tauri::command]
pub async fn delete_exam_question(db: State<'_, Database>, exam_id: i64, question_id: i64) -> Result<(), String> {
    db.delete_exam_question(exam_id, question_id)
        .map_err(|e| format!("Failed to delete exam question: {}", e))
}

#[tauri::command]
pub async fn delete_exam_questions_by_exam(db: State<'_, Database>, exam_id: i64) -> Result<(), String> {
    db.delete_exam_questions_by_exam(exam_id)
        .map_err(|e| format!("Failed to delete exam questions by exam: {}", e))
}

#[tauri::command]
pub async fn delete_exam_questions_by_question(db: State<'_, Database>, question_id: i64) -> Result<(), String> {
    db.delete_exam_questions_by_question(question_id)
        .map_err(|e| format!("Failed to delete exam questions by question: {}", e))
}