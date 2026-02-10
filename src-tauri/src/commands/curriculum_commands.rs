use tauri::State;
use crate::database::Database;
use crate::models::curriculum::{CurriculumView, SearchCurriculumParams, CreateCurriculumParams};

#[tauri::command]
pub async fn search_curriculum(
    db: State<'_, Database>,
    params: SearchCurriculumParams,
) -> Result<(Vec<CurriculumView>, i64), String> {
    db.search_curriculum(params)
        .map_err(|e| format!("Failed to search curriculum: {}", e))
}

#[tauri::command]
pub async fn create_curriculum(
    db: State<'_, Database>,
    curriculum: CreateCurriculumParams,
) -> Result<i64, String> {
    db.create_curriculum(curriculum)
        .map_err(|e| format!("Failed to create curriculum: {}", e))
}

#[tauri::command]
pub async fn update_curriculum(
    db: State<'_, Database>,
    code: String,
    curriculum: CreateCurriculumParams,
) -> Result<(), String> {
    db.update_curriculum(&code, curriculum)
        .map_err(|e| format!("Failed to update curriculum: {}", e))
}

#[tauri::command]
pub async fn delete_curriculum(
    db: State<'_, Database>,
    code: String,
) -> Result<(), String> {
    db.delete_curriculum(&code)
        .map_err(|e| format!("Failed to delete curriculum: {}", e))
}
