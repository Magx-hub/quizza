use tauri::State;
use crate::database::Database;

#[tauri::command]
pub async fn seed_database(db: State<'_, Database>) -> Result<(), String> {
    db.seed_sample_data()
        .map_err(|e| format!("Failed to seed sample data: {}", e))?;
    
    db.seed_mathematics_data()
        .map_err(|e| format!("Failed to seed mathematics data: {}", e))
}
