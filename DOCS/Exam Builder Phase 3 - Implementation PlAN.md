Exam Builder Phase 3 - Implementation Plan
Goal
Polish the Exam Builder experience and add essential export/management features: Exam Duplication, PDF Export, Status Management (Draft/Published), and Analytics.

User Review Required
IMPORTANT

PDF Export Method: I am proposing window.print() with a specialized CSS stylesheet (PrintExam.css). This allows for high-quality, perfectly formatted exam papers using standard web technologies. Alternately, we could use a library like jspdf, but window.print() is usually more reliable for complex layouts.

Database Migration: Adding a status field to the 
exams
 table will require a simple migration or a check-and-add logic on startup.

Proposed Changes
Backend
Database Functions
exams.rs
Add duplicate_exam: Deep copy an exam and its associated questions.
Add update_exam_status: Update the status field of an exam.
[migrations]
Add status column to 
exams
 table (defaulting to 'draft').
Tauri Commands
exam_commands.rs
Add duplicate_exam command.
Add update_exam_status command.
Frontend
Components
ExamList.jsx
Add "Duplicate" action to the exam cards/rows.
Show "Draft" vs "Published" badges.
ExamView.jsx
Add "Print Question Paper" button.
Add "Print Marking Scheme" button.
Implement specialized print layout.
ExamBuilder.jsx
Add "Save as Draft" option.
Final "Publish" action that sets status and locks the exam.
[NEW] 
ExamAnalytics.jsx
Visual summary of the exam:
Questions per Strand/Sub-strand.
Difficulty balance chart.
Total marks distribution.
API Updates
api.js
Add duplicateExam(id) function.
Add updateExamStatus(id, status) function.
Verification Plan
Automated Tests
None (Manual testing).

Manual Verification
Duplication: Duplicate an exam, check if all questions and details are copied with a "(Copy)" suffix in the title.
Printing: Open an exam, click "Print", and verify the layout in the print preview (no sidebars, clean typography, page breaks).
Status: Create an exam as draft, verify it's labeled as draft. Publish it and check status update.
Analytics: Verify the charts/stats match the actual questions in the exam.