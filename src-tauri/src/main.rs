// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use quizza_lib::database::Database;

fn main() {
    let db = Database::new(quizza_lib::database::DatabaseConfig::default()).expect("Failed to initialize database");
    tauri::Builder::default()
        .manage(db)
        .invoke_handler(tauri::generate_handler![
            // Dashboard commands
            quizza_lib::commands::dashboard_commands::get_dashboard_stats,
            quizza_lib::commands::dashboard_commands::get_recent_sessions,
            quizza_lib::commands::dashboard_commands::get_top_performers,
            // Houses commands
            quizza_lib::commands::houses_commands::get_all_houses,
            quizza_lib::commands::houses_commands::create_house,
            quizza_lib::commands::houses_commands::update_house,
            quizza_lib::commands::houses_commands::delete_house,
            // Seed
            quizza_lib::commands::seed_commands::seed_database,
            // Levels commands
            quizza_lib::commands::levels_commands::create_level,
            quizza_lib::commands::levels_commands::get_levels,
            quizza_lib::commands::levels_commands::get_level,
            quizza_lib::commands::levels_commands::update_level,
            quizza_lib::commands::levels_commands::delete_level,
            
            // Subjects commands
            quizza_lib::commands::subjects_commands::create_subject,
            quizza_lib::commands::subjects_commands::get_subjects,
            quizza_lib::commands::subjects_commands::get_subjects_by_level,
            quizza_lib::commands::subjects_commands::get_subject,
            quizza_lib::commands::subjects_commands::update_subject,
            quizza_lib::commands::subjects_commands::delete_subject,
            
            // Strands commands
            quizza_lib::commands::strands_commands::create_strand,
            quizza_lib::commands::strands_commands::get_strands,
            quizza_lib::commands::strands_commands::get_strands_by_subject,
            quizza_lib::commands::strands_commands::get_strand,
            quizza_lib::commands::strands_commands::update_strand,
            quizza_lib::commands::strands_commands::delete_strand,
            
            // Sub-strands commands
            quizza_lib::commands::sub_strands_commands::create_sub_strand,
            quizza_lib::commands::sub_strands_commands::get_sub_strands,
            quizza_lib::commands::sub_strands_commands::get_sub_strands_by_strand,
            quizza_lib::commands::sub_strands_commands::get_sub_strand,
            quizza_lib::commands::sub_strands_commands::update_sub_strand,
            quizza_lib::commands::sub_strands_commands::delete_sub_strand,
            
            // Content standards commands
            quizza_lib::commands::content_standards_commands::create_content_standard,
            quizza_lib::commands::content_standards_commands::get_content_standards,
            quizza_lib::commands::content_standards_commands::get_content_standards_by_sub_strand,
            quizza_lib::commands::content_standards_commands::get_content_standard,
            quizza_lib::commands::content_standards_commands::update_content_standard,
            quizza_lib::commands::content_standards_commands::delete_content_standard,
            
            // Indicators commands
            quizza_lib::commands::indicators_commands::create_indicator,
            quizza_lib::commands::indicators_commands::get_indicators,
            quizza_lib::commands::indicators_commands::get_indicators_by_content_standard,
            quizza_lib::commands::indicators_commands::get_indicator,
            quizza_lib::commands::indicators_commands::update_indicator,
            quizza_lib::commands::indicators_commands::delete_indicator,
            
            // Questions commands
            quizza_lib::commands::questions_commands::create_question,
            quizza_lib::commands::questions_commands::create_questions_bulk,
            quizza_lib::commands::questions_commands::get_questions,
            quizza_lib::commands::questions_commands::get_questions_by_type,
            quizza_lib::commands::questions_commands::get_questions_by_difficulty,
            quizza_lib::commands::questions_commands::get_questions_by_user,
            quizza_lib::commands::questions_commands::get_questions_by_indicator,
            quizza_lib::commands::questions_commands::get_question,
            quizza_lib::commands::questions_commands::update_question,
            quizza_lib::commands::questions_commands::delete_question,
            
            // Option items commands
            quizza_lib::commands::option_items_commands::create_option_item,
            quizza_lib::commands::option_items_commands::get_option_items,
            quizza_lib::commands::option_items_commands::get_option_items_by_question,
            quizza_lib::commands::option_items_commands::get_option_item,
            quizza_lib::commands::option_items_commands::update_option_item,
            quizza_lib::commands::option_items_commands::delete_option_item,
            
            // Question indicators commands
            quizza_lib::commands::question_indicators_commands::create_question_indicator,
            quizza_lib::commands::question_indicators_commands::get_question_indicators,
            quizza_lib::commands::question_indicators_commands::get_question_indicators_by_question,
            quizza_lib::commands::question_indicators_commands::get_question_indicators_by_indicator,
            quizza_lib::commands::question_indicators_commands::delete_question_indicator,
            quizza_lib::commands::question_indicators_commands::delete_question_indicators_by_question,
            quizza_lib::commands::question_indicators_commands::delete_question_indicators_by_indicator,
            
            // Exams commands
            quizza_lib::commands::exams_commands::create_exam,
            quizza_lib::commands::exams_commands::get_exams,
            quizza_lib::commands::exams_commands::get_exams_by_subject,
            quizza_lib::commands::exams_commands::get_exams_by_user,
            quizza_lib::commands::exams_commands::get_exam,
            quizza_lib::commands::exams_commands::update_exam,
            quizza_lib::commands::exams_commands::delete_exam,
            
            // Exam Builder commands
            quizza_lib::commands::exam_commands::create_exam_extended,
            quizza_lib::commands::exam_commands::get_exam_with_questions,
            quizza_lib::commands::exam_commands::update_exam_extended,
            quizza_lib::commands::exam_commands::search_questions_for_exam,
            quizza_lib::commands::exam_commands::add_questions_to_exam,
            quizza_lib::commands::exam_commands::remove_question_from_exam,
            quizza_lib::commands::exam_commands::auto_select_questions,
            quizza_lib::commands::exam_commands::reorder_exam_questions,
            quizza_lib::commands::exam_commands::duplicate_exam,
            quizza_lib::commands::exam_commands::update_exam_status,
            
            // Exam questions commands
            quizza_lib::commands::exam_questions_commands::create_exam_question,
            quizza_lib::commands::exam_questions_commands::get_exam_questions,
            quizza_lib::commands::exam_questions_commands::get_exam_questions_by_exam,
            quizza_lib::commands::exam_questions_commands::get_exam_questions_by_question,
            quizza_lib::commands::exam_questions_commands::update_exam_question_position,
            quizza_lib::commands::exam_questions_commands::delete_exam_question,
            quizza_lib::commands::exam_questions_commands::delete_exam_questions_by_exam,
            quizza_lib::commands::exam_questions_commands::delete_exam_questions_by_question,
            
            // Users commands
            quizza_lib::commands::users_commands::create_user,
            quizza_lib::commands::users_commands::get_users,
            quizza_lib::commands::users_commands::get_users_by_role,
            quizza_lib::commands::users_commands::get_user,
            quizza_lib::commands::users_commands::get_user_by_email,
            quizza_lib::commands::users_commands::update_user,
            quizza_lib::commands::users_commands::update_user_password,
            quizza_lib::commands::users_commands::delete_user,

            // Curriculum Management
            quizza_lib::commands::curriculum_commands::search_curriculum,
            quizza_lib::commands::curriculum_commands::create_curriculum,
            quizza_lib::commands::curriculum_commands::update_curriculum,
            quizza_lib::commands::curriculum_commands::delete_curriculum,
            // Contestants commands
            quizza_lib::commands::contestants_commands::get_contestants,
            quizza_lib::commands::contestants_commands::create_contestant,
            quizza_lib::commands::contestants_commands::update_contestant,
            quizza_lib::commands::contestants_commands::delete_contestant,
            quizza_lib::commands::study_note_commands::create_study_note,
            quizza_lib::commands::study_note_commands::get_study_note,
            quizza_lib::commands::study_note_commands::get_all_study_notes,
            quizza_lib::commands::study_note_commands::update_study_note,
            quizza_lib::commands::study_note_commands::delete_study_note,
            quizza_lib::commands::study_note_commands::create_slide,
            quizza_lib::commands::study_note_commands::get_slides_by_note,
            quizza_lib::commands::study_note_commands::update_slide,
            quizza_lib::commands::study_note_commands::delete_slide,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
