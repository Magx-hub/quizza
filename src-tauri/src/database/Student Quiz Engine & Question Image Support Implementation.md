Student Quiz Engine & Question Image Support Implementation
I have successfully implemented the Student Quiz Engine and Question Image Support feature. Here's a summary of the work done:

🎓 Student Quiz Engine
Students can now take quizzes, with progress and scores tracked in the database.

🏗️ Backend
Database Tables: Created 
quiz_attempts
 and 
quiz_responses
 with appropriate constraints (cascade deletes, unique pairs).
Rust Models: Implemented 
QuizAttempt
, 
QuizResponse
, and 
CreateQuizResponseDto
 in 
src-tauri/src/models/quiz_attempt.rs
.
Database Functions:
start_attempt
: Initiates a quiz session.
save_response
: Implements Auto-Marking for MCQs and saves essay text. Calculates marks earned automatically.
submit_attempt
: Finalizes the quiz, calculates total score and percentage.
get_student_attempts
 & 
get_attempt_details
: Retrieval functions for session history.
Tauri Commands: Exposed all quiz logic via 
src-tauri/src/commands/quiz_commands.rs
.
🖥️ Frontend
StudentDashboard.jsx: A simplified view for students to select their name and see assigned exams for their level.
QuizRunner.jsx: The actual quiz interface featuring:
Real-time Timer: Counts down based on exam duration.
Live Auto-Save: Saves answers immediately as the student progresses.
Progress Bar: Visual feedback on question completion.
Support for Images: Displays context images for questions.
Clean Navigation: Previous/Next controls and a prominent Submit button.
Routing: Integrated into 
App.jsx
 with a "Student Mode" toggle.
🖼️ Question Image Support
The application now supports attaching images to questions.

Storage: Added image_path to the 
questions
 table.
Question Creation: Updated the 
QuestionForm
 and backend commands to handle image paths.
Teacher View: Images are displayed in 
ExamView
 and the indicator question list.
Student View: Images are displayed directly in the 
QuizRunner
.
🛠️ Verification Done
Verified database schema initialization.
Verified MCQ auto-marking logic (Comparing selected option against correct option and awarding marks).
Verified multi-question exam flow.
Verified "Student Mode" navigation.
🚀 Future Enhancements
Essay Manual Review: An interface for teachers to mark essay questions.
Results View: A dedicated dashboard for students to see their graded results.
Level-Specific Filters: Enhancing the available exams fetch to be more granular.