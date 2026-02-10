Exam Builder Phase 1 - Implementation Plan
Goal
Implement a basic exam builder that allows teachers to create exams by manually selecting questions with filtering capabilities.

User Review Required
NOTE

This is Phase 1 (MVP) focusing on core functionality. Advanced features like auto-select and PDF export will come in later phases.

Proposed Changes
Backend (Rust)
[MODIFY] 
exam.rs
Add total_marks: Option<i32> field
Add instructions: Option<String> field
Create ExamWithQuestions struct containing exam + list of questions
[NEW] Database functions in 
exams.rs
get_exam_with_questions(exam_id) - Returns exam with full question details
update_exam_extended() - Update exam with new fields
[NEW] Database functions in 
questions.rs
search_questions_for_exam() - Advanced search with multiple filters:
subject_id: Option<i64>
strand_ids: Vec<i64>
sub_strand_ids: Vec<i64>
difficulty: Option<String>
qtype: Option<String>
Returns 
PaginatedQuestions

[NEW] Database functions in 
    exam_questions.rs
    add_questions_to_exam_bulk(exam_id, question_ids) - Bulk insert with auto-positioning

[NEW] exam_commands.rs
    create_exam_extended - Create exam with all fields
    get_exam_with_questions - Get exam with questions
    update_exam_extended - Update exam
    add_questions_to_exam - Add questions to exam
    remove_question_from_exam - Remove question
    reorder_exam_questions - Update positions

## Frontend (React)

[MODIFY] api.js
Add exam-related API functions:

    createExamExtended(examData)
    getExamWithQuestions(examId)
    updateExamExtended(examId, examData)
    addQuestionsToExam(examId, questionIds)
    removeQuestionFromExam(examId, questionId)
    searchQuestionsForExam(filters, page, limit)

[NEW] ExamBuilder.jsx
Main wizard component with 3 steps:

Exam Details
Question Selection
Preview & Save
Uses state management for:

Current step
Exam metadata
Selected questions
[NEW] 
ExamDetailsForm.jsx
Form for exam basic info:

Title (required)
Subject (dropdown)
Duration (minutes)
Instructions (textarea)
[NEW] 
QuestionSelector.jsx
Question selection interface:

Filter sidebar (Strand, Sub-strand, Difficulty, Type)
Question table with checkboxes
Selected questions panel
Pagination controls
[NEW] 
ExamPreview.jsx
Preview component showing:

Exam details
All selected questions in order
Total marks
Actions: Save, Edit, Cancel
[NEW] 
ExamList.jsx
List all exams with:

Table view (Title, Subject, Questions, Created)
Actions: View, Edit, Delete, Duplicate
[MODIFY] 
App.jsx
Add routes:

/exams - ExamList
/exams/new - ExamBuilder
/exams/:id - ExamViewer
/exams/:id/edit - ExamBuilder (edit mode)
Database Schema Updates
Extend exams table
sql
ALTER TABLE exams ADD COLUMN total_marks INTEGER;
ALTER TABLE exams ADD COLUMN instructions TEXT;

## Verification Plan

## Manual Testing
    Create new exam with details
    Filter questions by strand and difficulty
    Select 10-15 questions
    Preview exam
    Save exam
    View exam in list
    Edit existing exam
    Delete exam

## Edge Cases
    Empty question selection
    Duplicate question prevention
    Large question sets (100+)
    Filter combinations