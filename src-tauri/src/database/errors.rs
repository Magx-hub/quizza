// src-tauri/src/database/errors.rs
use thiserror::Error;

#[derive(Error, Debug)]
pub enum DatabaseError {
    // #[error("Database connection error: {0}")]
    // ConnectionError(String),
    
    #[error("SQLite error: {0}")]
    SqliteError(#[from] rusqlite::Error),
    
    #[error("No Rows Afftected Error")]
    NoRowsAffected,

    #[error("Pool error: {0}")]
    PoolError(#[from] r2d2::Error),
    
    #[error("Serialization error: {0}")]
    SerializationError(String),

    // #[error("Migration error: {0}")]
    // MigrationError(String),
    
    // #[error("Invalid configuration: {0}")]
    // ConfigError(String),
    
    #[error("Data validation error: {0}")]
    ValidationError(String),

    // #[error("Data validation error: {0}")]
    // InvalidParameter(&'static str),

    // #[error("Database lock error")]
    // LockError,

    // #[error("Item not found: {0}")]
    // NotFound(String),

    #[error("IO error: {0}")]
    IoError(std::io::Error),

    #[error("String Error")]
    StringError(String),
}

impl From<std::io::Error> for DatabaseError {
    fn from(err: std::io::Error) -> Self {
        DatabaseError::IoError(err)
    }
}


impl From<String> for DatabaseError {
    fn from(err: String) -> DatabaseError {
        DatabaseError::StringError(err)
    }
}