use tauri::State;
use crate::database::Database;
use crate::database::dashboard::{DashboardStats, RecentSession};

#[tauri::command]
pub async fn get_dashboard_stats(db: State<'_, Database>) -> Result<DashboardStats, String> {
    db.get_dashboard_stats()
        .map_err(|e| format!("Failed to get dashboard stats: {}", e))
}

#[tauri::command]
pub async fn get_recent_sessions(db: State<'_, Database>, limit: i64) -> Result<Vec<RecentSession>, String> {
    db.get_recent_sessions(limit)
        .map_err(|e| format!("Failed to get recent sessions: {}", e))
}

#[tauri::command]
pub async fn get_top_performers(_db: State<'_, Database>, _limit: i64) -> Result<Vec<serde_json::Value>, String> {
    // No quiz attempts/scores table yet - return empty list
    Ok(vec![])
}
