use tauri::State;
use crate::database::Database;
use crate::models::user::User;

#[tauri::command]
pub async fn create_user(db: State<'_, Database>, name: String, email: String, password_hash: String, role: String) -> Result<i64, String> {
    db.create_user(&name, &email, &password_hash, &role)
        .map_err(|e| format!("Failed to create user: {}", e))
}

#[tauri::command]
pub async fn get_users(db: State<'_, Database>) -> Result<Vec<User>, String> {
    db.get_users()
        .map_err(|e| format!("Failed to get users: {}", e))
}

#[tauri::command]
pub async fn get_users_by_role(db: State<'_, Database>, role: String) -> Result<Vec<User>, String> {
    db.get_users_by_role(&role)
        .map_err(|e| format!("Failed to get users by role: {}", e))
}

#[tauri::command]
pub async fn get_user(db: State<'_, Database>, user_id: i64) -> Result<User, String> {
    db.get_user(user_id)
        .map_err(|e| format!("Failed to get user: {}", e))
}

#[tauri::command]
pub async fn get_user_by_email(db: State<'_, Database>, email: String) -> Result<User, String> {
    db.get_user_by_email(&email)
        .map_err(|e| format!("Failed to get user by email: {}", e))
}

#[tauri::command]
pub async fn update_user(db: State<'_, Database>, user_id: i64, name: String, email: String, role: String) -> Result<(), String> {
    db.update_user(user_id, &name, &email, &role)
        .map_err(|e| format!("Failed to update user: {}", e))
}

#[tauri::command]
pub async fn update_user_password(db: State<'_, Database>, user_id: i64, password_hash: String) -> Result<(), String> {
    db.update_user_password(user_id, &password_hash)
        .map_err(|e| format!("Failed to update user password: {}", e))
}

#[tauri::command]
pub async fn delete_user(db: State<'_, Database>, user_id: i64) -> Result<(), String> {
    db.delete_user(user_id)
        .map_err(|e| format!("Failed to delete user: {}", e))
}