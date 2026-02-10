use tauri::State;
use crate::database::Database;
use crate::models::option_item::OptionItem;

#[tauri::command]
pub async fn create_option_item(db: State<'_, Database>, question_id: i64, label: String, text: String, is_correct: bool) -> Result<i64, String> {
    db.create_option_item(question_id, &label, &text, is_correct)
        .map_err(|e| format!("Failed to create option item: {}", e))
}

#[tauri::command]
pub async fn get_option_items(db: State<'_, Database>) -> Result<Vec<OptionItem>, String> {
    db.get_option_items()
        .map_err(|e| format!("Failed to get option items: {}", e))
}

#[tauri::command]
pub async fn get_option_items_by_question(db: State<'_, Database>, question_id: i64) -> Result<Vec<OptionItem>, String> {
    db.get_option_items_by_question(question_id)
        .map_err(|e| format!("Failed to get option items by question: {}", e))
}

#[tauri::command]
pub async fn get_option_item(db: State<'_, Database>, option_item_id: i64) -> Result<OptionItem, String> {
    db.get_option_item(option_item_id)
        .map_err(|e| format!("Failed to get option item: {}", e))
}

#[tauri::command]
pub async fn update_option_item(db: State<'_, Database>, option_item_id: i64, question_id: i64, label: String, text: String, is_correct: bool) -> Result<(), String> {
    db.update_option_item(option_item_id, question_id, &label, &text, is_correct)
        .map_err(|e| format!("Failed to update option item: {}", e))
}

#[tauri::command]
pub async fn delete_option_item(db: State<'_, Database>, option_item_id: i64) -> Result<(), String> {
    db.delete_option_item(option_item_id)
        .map_err(|e| format!("Failed to delete option item: {}", e))
}