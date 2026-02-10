use tauri::State;
use crate::database::Database;
use crate::models::study_note::{StudyNote, Slide, CreateStudyNoteDto, CreateSlideDto};
use std::vec::Vec;

#[tauri::command]
pub async fn create_study_note(db: State<'_, Database>, data: CreateStudyNoteDto) -> Result<i64, String> {
    db.create_study_note(&data.title, data.indicator_id, data.content_standard_id)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn get_study_note(db: State<'_, Database>, id: i64) -> Result<StudyNote, String> {
    db.get_study_note(id)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn get_all_study_notes(db: State<'_, Database>) -> Result<Vec<StudyNote>, String> {
    db.get_all_study_notes()
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn update_study_note(db: State<'_, Database>, id: i64, data: CreateStudyNoteDto) -> Result<(), String> {
    db.update_study_note(id, &data.title, data.indicator_id, data.content_standard_id)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn delete_study_note(db: State<'_, Database>, id: i64) -> Result<(), String> {
    db.delete_study_note(id)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn create_slide(db: State<'_, Database>, data: CreateSlideDto) -> Result<i64, String> {
    db.create_slide(
        data.note_id,
        data.content,
        data.image_path,
        data.position,
        data.is_flashcard,
        data.flashcard_answer,
        data.linked_questions,
    )
    .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn get_slides_by_note(db: State<'_, Database>, note_id: i64) -> Result<Vec<Slide>, String> {
    db.get_slides_by_note(note_id)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn update_slide(db: State<'_, Database>, id: i64, data: CreateSlideDto) -> Result<(), String> {
    db.update_slide(
        id,
        data.content,
        data.image_path,
        data.position,
        data.is_flashcard,
        data.flashcard_answer,
        data.linked_questions,
    )
    .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn delete_slide(db: State<'_, Database>, id: i64) -> Result<(), String> {
    db.delete_slide(id)
        .map_err(|e| e.to_string())
}
