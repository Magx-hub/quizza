use tauri::State;
use crate::database::Database;
use crate::models::question::Question;

#[tauri::command]
pub async fn create_question(
    db: State<'_, Database>, 
    qtype: String, 
    text: String, 
    difficulty: Option<String>, 
    marks: i32, 
    created_by: i64,
    curriculum_code: Option<String>,
    subject: Option<String>,
    strand: Option<String>,
    sub_strand: Option<String>,
    content_standard: Option<String>,
    indicator: Option<String>,
    indicator_id: Option<i64>,
    options: Vec<String>,
    correct_answer: i32,
    image_path: Option<String>
) -> Result<i64, String> {
    db.create_question(
        &qtype, 
        &text, 
        difficulty.as_deref(), 
        marks, 
        created_by, 
        curriculum_code.as_deref(), 
        subject.as_deref(), 
        strand.as_deref(), 
        sub_strand.as_deref(), 
        content_standard.as_deref(), 
        indicator.as_deref(),
        indicator_id,
        options,
        correct_answer,
        image_path.as_deref()
    )
    .map_err(|e| format!("Failed to create question: {}", e))
}

#[tauri::command]
pub async fn create_questions_bulk(
    db: State<'_, Database>, 
    questions: Vec<crate::models::question::CreateQuestionDto>
) -> Result<i64, String> {
    db.create_questions_bulk(questions)
        .map_err(|e| format!("Failed to create questions: {}", e))
}

#[tauri::command]
pub async fn get_questions(db: State<'_, Database>) -> Result<Vec<Question>, String> {
    db.get_questions()
        .map_err(|e| format!("Failed to get questions: {}", e))
}

#[tauri::command]
pub async fn get_questions_by_type(db: State<'_, Database>, qtype: String) -> Result<Vec<Question>, String> {
    db.get_questions_by_type(&qtype)
        .map_err(|e| format!("Failed to get questions by type: {}", e))
}

#[tauri::command]
pub async fn get_questions_by_difficulty(db: State<'_, Database>, difficulty: String) -> Result<Vec<Question>, String> {
    db.get_questions_by_difficulty(&difficulty)
        .map_err(|e| format!("Failed to get questions by difficulty: {}", e))
}

#[tauri::command]
pub async fn get_questions_by_user(db: State<'_, Database>, user_id: i64) -> Result<Vec<Question>, String> {
    db.get_questions_by_user(user_id)
        .map_err(|e| format!("Failed to get questions by user: {}", e))
}

#[tauri::command]
pub async fn get_questions_by_indicator(
    db: State<'_, Database>, 
    indicator_id: i64,
    page: Option<i64>,
    limit: Option<i64>
) -> Result<crate::models::question::PaginatedQuestions, String> {
    let p = page.unwrap_or(1);
    let l = limit.unwrap_or(10);
    db.get_questions_by_indicator(indicator_id, p, l)
        .map_err(|e| format!("Failed to get questions by indicator: {}", e))
}

#[tauri::command]
pub async fn get_question(db: State<'_, Database>, question_id: i64) -> Result<Question, String> {
    db.get_question(question_id)
        .map_err(|e| format!("Failed to get question: {}", e))
}

#[tauri::command]
pub async fn update_question(
    db: State<'_, Database>, 
    question_id: i64, 
    qtype: String, 
    text: String, 
    difficulty: Option<String>, 
    marks: i32,
    curriculum_code: Option<String>,
    subject: Option<String>,
    strand: Option<String>,
    sub_strand: Option<String>,
    content_standard: Option<String>,
    indicator: Option<String>,
    indicator_id: Option<i64>,
    options: Vec<String>,
    correct_answer: i32,
    image_path: Option<String>
) -> Result<(), String> {
    db.update_question(
        question_id, 
        &qtype, 
        &text, 
        difficulty.as_deref(), 
        marks,
        curriculum_code.as_deref(),
        subject.as_deref(),
        strand.as_deref(),
        sub_strand.as_deref(),
        content_standard.as_deref(),
        indicator.as_deref(),
        indicator_id,
        options,
        correct_answer,
        image_path.as_deref()
    )
    .map_err(|e| format!("Failed to update question: {}", e))
}

#[tauri::command]
pub async fn delete_question(db: State<'_, Database>, question_id: i64) -> Result<(), String> {
    db.delete_question(question_id)
        .map_err(|e| format!("Failed to delete question: {}", e))
}
