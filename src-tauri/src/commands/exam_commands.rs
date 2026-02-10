use tauri::State;
use crate::database::Database;
use crate::models::exam::ExamWithQuestions;

#[tauri::command]
pub async fn create_exam_extended(
    db: State<'_, Database>,
    title: String,
    subject_id: i64,
    duration: i32,
    total_marks: Option<i32>,
    instructions: Option<String>,
    status: Option<String>,
    created_by: i64
) -> Result<i64, String> {
    db.create_exam_extended(&title, subject_id, duration, total_marks, instructions.as_deref(), status.as_deref(), created_by)
        .map_err(|e| format!("Failed to create exam: {}", e))
}

#[tauri::command]
pub async fn get_exam_with_questions(db: State<'_, Database>, exam_id: i64) -> Result<ExamWithQuestions, String> {
    db.get_exam_with_questions(exam_id)
        .map_err(|e| format!("Failed to get exam with questions: {}", e))
}

#[tauri::command]
pub async fn update_exam_extended(
    db: State<'_, Database>,
    exam_id: i64,
    title: String,
    subject_id: i64,
    duration: i32,
    total_marks: Option<i32>,
    instructions: Option<String>
) -> Result<(), String> {
    db.update_exam_extended(exam_id, &title, subject_id, duration, total_marks, instructions.as_deref())
        .map_err(|e| format!("Failed to update exam: {}", e))
}

#[tauri::command]
pub async fn search_questions_for_exam(
    db: State<'_, Database>,
    subject_id: Option<i64>,
    strand_ids: Vec<i64>,
    sub_strand_ids: Vec<i64>,
    difficulty: Option<String>,
    qtype: Option<String>,
    strand_text: Option<String>,
    sub_strand_text: Option<String>,
    content_standard_text: Option<String>,
    page: Option<i64>,
    limit: Option<i64>
) -> Result<crate::models::question::PaginatedQuestions, String> {
    let p = page.unwrap_or(1);
    let l = limit.unwrap_or(10);
    db.search_questions_for_exam(
        subject_id, 
        strand_ids, 
        sub_strand_ids, 
        difficulty.as_deref(), 
        qtype.as_deref(),
        strand_text.as_deref(),
        sub_strand_text.as_deref(),
        content_standard_text.as_deref(),
        p, 
        l
    )
        .map_err(|e| format!("Failed to search questions: {}", e))
}

#[tauri::command]
pub async fn auto_select_questions(
    db: State<'_, Database>,
    count: i32,
    subject_id: Option<i64>,
    difficulty: Option<String>,
    qtype: Option<String>,
    strand_text: Option<String>,
    sub_strand_text: Option<String>,
    content_standard_text: Option<String>,
) -> Result<Vec<crate::models::question::Question>, String> {
    db.auto_select_questions(
        count,
        subject_id,
        difficulty.as_deref(),
        qtype.as_deref(),
        strand_text.as_deref(),
        sub_strand_text.as_deref(),
        content_standard_text.as_deref()
    )
        .map_err(|e| format!("Failed to auto-select questions: {}", e))
}

#[tauri::command]
pub async fn reorder_exam_questions(
    db: State<'_, Database>,
    exam_id: i64,
    orders: Vec<(i64, i32)>
) -> Result<(), String> {
    db.reorder_exam_questions(exam_id, orders)
        .map_err(|e| format!("Failed to reorder questions: {}", e))
}

#[tauri::command]
pub async fn add_questions_to_exam(
    db: State<'_, Database>,
    exam_id: i64,
    question_ids: Vec<i64>
) -> Result<(), String> {
    db.add_questions_to_exam_bulk(exam_id, question_ids)
        .map_err(|e| format!("Failed to add questions to exam: {}", e))
}

#[tauri::command]
pub async fn remove_question_from_exam(
    db: State<'_, Database>,
    exam_id: i64,
    question_id: i64
) -> Result<(), String> {
    db.delete_exam_question(exam_id, question_id)
        .map_err(|e| format!("Failed to remove question from exam: {}", e))
}

#[tauri::command]
pub async fn duplicate_exam(db: State<'_, Database>, exam_id: i64) -> Result<i64, String> {
    db.duplicate_exam(exam_id)
        .map_err(|e| format!("Failed to duplicate exam: {}", e))
}

#[tauri::command]
pub async fn update_exam_status(
    db: State<'_, Database>,
    exam_id: i64,
    status: String
) -> Result<(), String> {
    db.update_exam_status(exam_id, &status)
        .map_err(|e| format!("Failed to update exam status: {}", e))
}
