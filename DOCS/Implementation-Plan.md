Proposed Changes
We will refactor 
src/components/Curriculum.jsx
 and split it into smaller, more manageable components.

1. New Layout Architecture
CurriculumLayout: The main container.
Left Pane (CurriculumTree): A hierarchical tree or cascading list allowing users to browse Levels -> Subjects -> Strands -> Sub-strands -> Standards -> Indicators without losing context.
Right Pane (DetailView): Displays the selected item. If an Indicator is selected, it shows the Indicator details AND the list of associated questions.
2. Component Structure
[MODIFY] 
Curriculum.jsx
Transform into the main layout container.
Manage the selected item state (global selection).
Render CurriculumTree (left) and DetailView (right).
[NEW] src/components/curriculum/CurriculumTree.jsx
Recursive or iterative component to render the hierarchy.
Allows expanding/collapsing nodes.
Highlights the currently selected node.
[NEW] src/components/curriculum/IndicatorView.jsx
specific view when an Indicator is selected.
Shows Indicator metadata (Code, Description).
Questions Section:
List of linked questions (reusing logic from existing modal).
"Add Question" Action: Opens the form (either modal or side-panel) pre-filled with this Indicator.
Bulk Actions: Import/Export CSV (ported from current 
Curriculum.jsx
).
[NEW] src/components/curriculum/QuestionList.jsx
Extracted from 
Curriculum.jsx
's modal logic.
Renders the list of questions with Edit/Delete actions.
3. Data Flow
Fetch on Demand: The Tree will fetch children when a node is expanded (lazy loading) to avoid loading the entire database at once.
Context/Props: Pass the selectedIndicator down to the 
QuestionList
.
Verification Plan
Manual Verification
Navigation:
Click "Curriculum" tab.
Verify the new Split-Pane layout appears.
Click a Level (e.g., "JHS 1") -> Subject -> Strand... down to Indicator.
Verify the Tree expands correctly.
Selection:
Click an Indicator in the Tree.
Verify the Right Pane shows the IndicatorView.
Question Management:
In IndicatorView, verify existing questions are listed.
Click "Add Question".
Fill out the form and Save.
Verify the new question appears in the list immediately.
Edit and Delete a question and verify updates.
Responsiveness:
Check mobile view (sidebar should likely collapse or become a drawer).