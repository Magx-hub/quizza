use serde::Deserialize;
use tauri::State;
use crate::database::Database;
use crate::models::house::House;

#[tauri::command]
pub async fn get_all_houses(db: State<'_, Database>) -> Result<Vec<House>, String> {
    db.get_houses()
        .map_err(|e| format!("Failed to get houses: {}", e))
}

#[derive(Debug, Deserialize)]
pub struct CreateHousePayload {
    pub name: String,
    pub color: String,
}

#[tauri::command]
pub async fn create_house(db: State<'_, Database>, house: CreateHousePayload) -> Result<i64, String> {
    db.create_house(&house.name, &house.color)
        .map_err(|e| format!("Failed to create house: {}", e))
}

#[derive(Debug, Deserialize)]
pub struct UpdateHousePayload {
    pub name: Option<String>,
    pub color: Option<String>,
    pub points: Option<i64>,
}

#[tauri::command]
pub async fn update_house(
    db: State<'_, Database>,
    house_id: i64,
    house: UpdateHousePayload,
) -> Result<(), String> {
    let current = db.get_house(house_id).map_err(|e| format!("House not found: {}", e))?;
    let name = house.name.unwrap_or(current.name);
    let color = house.color.unwrap_or(current.color);
    let points = house.points.unwrap_or(current.points);
    db.update_house(house_id, &name, &color, points)
        .map_err(|e| format!("Failed to update house: {}", e))
}

#[tauri::command]
pub async fn delete_house(db: State<'_, Database>, house_id: i64) -> Result<(), String> {
    db.delete_house(house_id)
        .map_err(|e| format!("Failed to delete house: {}", e))
}
