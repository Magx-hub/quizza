Exam Builder Feature Design
Overview
A comprehensive exam builder that allows teachers to create End of Term Exams by selecting questions from the question bank with intelligent filtering and selection capabilities.

User Flow
1. Exam Creation Wizard
Start → Exam Details → Question Selection → Review & Finalize → Save
2. Exam Details Step
Title: e.g., "End of Term 1 Exam - Mathematics"
Subject: Select from available subjects
Duration: Time limit in minutes
Total Marks: Auto-calculated or manual entry
Instructions: Custom instructions for students
3. Question Selection Step (The Core Feature)
Section-Based Approach ✅ RECOMMENDED
Organize the exam into sections with different question types:

Section A: Multiple Choice Questions (MCQs)

Set target count (e.g., 20, 30, or 40 MCQs)
Filter by:
Strand(s)
Sub-strand(s)
Content Standard(s)
Indicator(s)
Difficulty (Easy/Medium/Hard)
Selection modes:
Manual: Browse and select individual questions
Auto-select: Randomly pick from filtered pool
Smart-select: Distribute evenly across selected topics
Section B: Essay Questions

Set target count (e.g., 5 essay questions)
Same filtering options as MCQs
Manual selection recommended for essays
Question Browser Interface
┌─────────────────────────────────────────────────────┐
│ Filters                                             │
│ ├─ Strand: [Dropdown]                              │
│ ├─ Sub-strand: [Dropdown]                          │
│ ├─ Difficulty: [Easy] [Medium] [Hard]              │
│ └─ Type: [MCQ] [Essay] [All]                       │
├─────────────────────────────────────────────────────┤
│ Available Questions (25)          Selected (12/20)  │
├─────────────────────────────────────────────────────┤
│ [Table with pagination]                             │
│ ☐ Q1: What is photosynthesis?        [Easy] [Add]  │
│ ☑ Q2: Explain the water cycle...     [Med]  [✓]    │
│ ☐ Q3: Calculate the area of...       [Hard] [Add]  │
├─────────────────────────────────────────────────────┤
│ [Previous] [Next]        [Auto-Select] [Clear All]  │
└─────────────────────────────────────────────────────┘
4. Review & Finalize Step
Preview entire exam
Reorder questions (drag-and-drop)
Adjust marks per question
Remove/replace questions
See total marks and question distribution
Technical Implementation
Database Schema (Already Exists)
sql
-- exams table
CREATE TABLE exams (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    subject_id INTEGER,
    duration INTEGER,
    created_by INTEGER,
    created_at TEXT
);
-- exam_questions table (junction table)
CREATE TABLE exam_questions (
    exam_id INTEGER,
    question_id INTEGER,
    position INTEGER,  -- Order in exam
    PRIMARY KEY (exam_id, question_id)
);
Additional Fields Needed
Consider extending the 
Exam
 model:

rust
pub struct Exam {
    pub id: i64,
    pub title: String,
    pub subject_id: i64,
    pub duration: i32,
    pub total_marks: Option<i32>,
    pub instructions: Option<String>,
    pub created_by: i64,
    pub created_at: String,
}
Backend API Endpoints (New)
Search Questions with Filters

rust
pub fn search_questions_for_exam(
    &self,
    subject_id: Option<i64>,
    strand_ids: Vec<i64>,
    difficulty: Option<String>,
    qtype: Option<String>,
    page: i64,
    limit: i64
) -> DbResult<PaginatedQuestions>
Auto-Select Questions

rust
pub fn auto_select_questions(
    &self,
    count: i32,
    filters: QuestionFilters,
    distribution: SelectionStrategy
) -> DbResult<Vec<Question>>
Bulk Add Questions to Exam

rust
pub fn add_questions_to_exam(
    &self,
    exam_id: i64,
    question_ids: Vec<i64>
) -> DbResult<()>
Get Exam with Full Questions

rust
pub fn get_exam_with_questions(
    &self,
    exam_id: i64
) -> DbResult<ExamWithQuestions>
Frontend Components
ExamBuilder.jsx - Main wizard component
ExamDetailsForm.jsx - Step 1: Basic exam info
QuestionSelector.jsx - Step 2: Question selection interface
Filters sidebar
Question browser table
Selected questions panel
ExamPreview.jsx - Step 3: Review and finalize
ExamList.jsx - List all created exams
ExamViewer.jsx - View/Edit existing exam
Key Features
✅ Must-Have Features
Multi-criteria filtering (strand, difficulty, type)
Manual question selection with preview
Pagination for large question banks
Section organization (MCQ vs Essay)
Question reordering in exam
Exam preview before saving
🎯 Nice-to-Have Features
Auto-select with distribution (even spread across topics)
Question bank statistics (show coverage)
Duplicate exam (copy existing exam)
Export to PDF (formatted exam paper)
Question difficulty balance (suggest mix)
Save as draft (incomplete exams)
Implementation Phases
Phase 1: Basic Exam Builder
Create exam with title, subject, duration
Manual question selection with basic filters
Add/remove questions
Save exam
Phase 2: Advanced Selection
Multi-filter support
Auto-select functionality
Question reordering
Section organization
Phase 3: Polish & Export
Exam preview
PDF export
Duplicate exam
Analytics/statistics
UI/UX Recommendations
Progressive Disclosure: Show filters only when needed
Visual Feedback: Clear indication of selected questions
Quick Actions: Bulk select/deselect, clear all
Keyboard Shortcuts: Space to select, arrows to navigate
Responsive Design: Works on tablets for teachers
Save Progress: Auto-save draft exams
Example User Journey
Teacher: "I need to create a 40-question MCQ exam for Basic 8 Mathematics"
1. Click "Create Exam" → Enter details
2. Section A: MCQs
   - Filter: Subject = Mathematics, Type = MCQ
   - Filter: Strands = [Algebra, Geometry]
   - Click "Auto-Select 40 questions"
   - System distributes: 20 Algebra + 20 Geometry
3. Section B: Essays
   - Filter: Type = Essay, Difficulty = Medium
   - Manually select 5 questions
4. Review exam → Reorder if needed
5. Save → Exam ready for use
Conclusion
The Section-Based Approach with Manual + Auto-Select hybrid is the most flexible and teacher-friendly solution. It balances control with convenience, allowing teachers to quickly build exams while maintaining quality and curriculum alignment.