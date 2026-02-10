Exam Builder Phase 2 Walkthrough: Advanced Question Selection
This walkthrough demonstrates the new advanced question selection capabilities implemented in Phase 2 of the Exam Builder.

Key Features Implemented
1. Advanced Question Filtering
Curriculum Hierarchy Filters: Teachers can now filter questions by Strand, Sub-Strand, and Content Standard.
Dynamic Selectors: Sub-Strand options update based on the selected Strand, and Content Standards update based on the selected Sub-Strand.
Backend Integration: The search query now uses LIKE filtering on the database level for precise curriculum-based selection.
2. Auto-Select Questions
One-Click Selection: Use the new "Auto-Select Questions" tool to randomly add questions to your exam.
Criteria-Based: Auto-selection respects your current filters (type, difficulty, strand, etc.).
Smart Merging: Automatically avoids adding duplicate questions that are already in your exam.
3. Drag-and-Drop Reordering
Custom Order: In the "Preview & Save" step, you can now reorder selected questions using a professional drag-and-drop interface.
Visual Feedback: Real-time visual feedback during dragging, including highlighting the active item.
Automatic Numbering: Question numbers (1, 2, 3...) update instantly as you change their positions.
4. Section Organization
Type-Based Tabs: Switch between "All", "MCQs", and "Essays" in the Question Selector to quickly find specific question types.
Automatic Section Headers: In the exam preview, questions are automatically preceded by section headers if they are grouped by type.
How to Verify
Open Exam Builder: Click "Create Exam" from the Exam List.
Step 2 (Select Questions):
Try selecting a Strand; notice the Sub-Strand dropdown updates.
Use the Auto-Select tool by entering a count and clicking "Select Questions".
Switch between Multiple Choice and Essay tabs at the top.
Step 3 (Preview & Save):
Use the Grip Handle (⠿ icon) on the left side of any question to drag and reorder it.
Observe the section headers (e.g., "Section: Multiple Choice Questions") appear or merge as you reorder questions.
Save: Click "Save Exam" to persist your exam and its question order.
Technical Summary
Backend: Updated 
src-tauri/src/database/questions.rs
 with 
search_questions_for_exam
 enhancements and 
auto_select_questions
. Added 
reorder_exam_questions
 in 
exam_questions.rs
.
API: Updated 
src/api.js
 with new Tauri command wrappers.
Frontend:
Integrated @dnd-kit for robust drag-and-drop.
Enhanced 
QuestionSelector.jsx
 with advanced filtering and auto-select UI.
Refactored 
ExamPreview.jsx
 for sortable list management.