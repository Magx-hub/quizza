Complete Quiz System Plan for a Basic School (Tauri + React + Javascript + Tailwindcss + lucide-react)
This plan is sufficient to start development immediately and scale later for BECE-style assessments.

System Overview (Teacher-Friendly)
This is an offline-first desktop quiz system for a basic school where:
•	(Admin/Teacher) manages:
o	Question Bank (CRUD)
o	Quizzes (timed or untimed)
o	Contestants (students)
o	Houses (Red, Blue, Green, Yellow, etc.)
•	The system:
o	Builds quizzes based on GES Curriculum structure
o	Automatically scores quizzes
o	Saves student progress and results
o	Generates reports (by student, house, subject, level)
Built with:
•	Tauri → Desktop app (fast, secure)
•	React (JavaScript) → UI logic
•	Tailwind CSS → Styling
•	lucide-react → Icons
•	SQLite (via Tauri) → Local database

User Roles
Admin
•	Full access
•	Create/edit/delete:
o	Questions
o	Quizzes
o	Students
o	Houses
•	View analytics and results
Student (Contestant)
•	Take assigned quizzes
•	View scores (optional)

Curriculum-Based Data Structure (Very Important)
Your system should follow GES Curriculum hierarchy:
Level
└── Subject
└── Strand
└── Sub-Strand
└── Content Standard
└── Indicator
└── Questions

Core Modules (System Breakdown)
4.1 Question Bank Module (CRUD)
Each question should store:
{
id: "uuid",
level: "JHS 2",
subject: "Integrated Science",
strand: "Diversity of Matter",
subStrand: "Living and Non-living Things",
contentStandard: "B2.1.1.1",
indicator: "Classify objects as living or non-living",
questionType: "mcq", // mcq | truefalse | short
questionText: "Which of the following is a living thing?",
options: ["Stone", "Chair", "Goat", "Book"],
correctAnswer: "Goat",
marks: 1,
difficulty: "easy",
createdAt: "timestamp"
}
✅ Admin Features:
•	Add question manually
•	Edit question
•	Delete question
•	Filter by:
o	Level
o	Subject
o	Strand
o	Difficulty

4.2 Quiz Management Module
Quiz entity:
{
id: "uuid",
title: "JHS 2 Science Quiz – Term 1",
level: "JHS 2",
subject: "Integrated Science",
duration: 20, // minutes
totalMarks: 30,
quizMode: "timed",
questionSelection: {
strand: "Diversity of Matter",
subStrand: "Living and Non-living Things",
contentStandard: "B2.1.1.1",
indicator: "Classify objects",
numberOfQuestions: 20
},
shuffleQuestions: true,
shuffleOptions: true,
status: "draft | published"
}
✅ Admin can:
•	Create quiz using curriculum filters
•	Auto-pick questions from Question Bank
•	Set time limit
•	Publish or unpublish quiz

4.3 Contestants (Students)
{
id: "uuid",
name: "Kwame Mensah",
level: "JHS 2",
indexNumber: "JHS2-014",
houseId: "red",
}
Admin features:
•	Add students manually
•	Import students (CSV later)
•	Assign students to houses

4.4 Houses Module (Inter-House Competitions)
{
id: "red",
name: "Red House",
color: "#ef4444"
}
System auto-calculates:
•	Total house score
•	Average score
•	Ranking

Quiz Engine (Core Logic)
Quiz Flow:

Student logs in / selects name

Selects quiz

Timer starts

Questions displayed one by one

Answers saved locally in real-time

Auto-submit when time ends
Answer Storage:
{
quizId: "uuid",
studentId: "uuid",
answers: [
{ questionId: "q1", selected: "Goat", correct: true }
],
score: 18,
percentage: 90,
completedAt: "timestamp"
}

Scoring System
•	MCQ → auto-marked
•	True/False → auto-marked
•	Short answer → optional manual review
Score calculation:
percentage = (score / totalMarks) * 100

Progress & Reports
Student Progress
•	Attempts per subject
•	Average score
•	Best score
Admin Reports
•	Subject performance
•	Strand mastery
•	House rankings
•	Weak indicators (very useful for lesson planning)

Suggested Folder Structure (React + Tauri)
src/
├── app/
│    ├── admin/
│    │    ├── questions/
│    │    ├── quizzes/
│    │    ├── students/
│    │    └── houses/
│    └── student/
│         ├── take-quiz/
│         └── results/
├── components/
├── contexts/
│    ├── AuthContext.js
│    └── QuizContext.js
├── db/
│    └── sqlite.js
├── utils/
│    ├── scoring.js
│    └── quizGenerator.js
└── App.jsx

Recommended Libraries
Purpose	Library
Routing	react-router-dom
Forms	react-hook-form
State	Zustand
Charts	recharts
UUID	uuid
Database	better-sqlite3 (Tauri side)
Notifications	sonner

Security & Reliability (Important in Exams)
•	Disable window refresh during quiz
•	Auto-save answers every click
•	Lock quiz after submission
•	Admin PIN for sensitive actions

Future Enhancements (Optional)
•	PDF result export
•	BECE-style aggregates
•	Question image support
•	Network sync between computers
•	Student login with PIN

Why This Fits You Perfectly
Based on your:
•	Experience with Tauri + React
•	Work on JHS assessment systems
•	Focus on GES curriculum & weak areas
👉 This system directly supports diagnostic teaching and inter-house academic competitions.

Next Step?


## ==================================================================================================================================


This is a professional-grade architecture. To move from **Plan** to **Production**, the most critical next step is setting up the **Database Layer** and the **Curriculum Mapping**, as these form the backbone of the entire system.

Here is your immediate **Development Roadmap** divided into logical sprints:

---

### Phase 1: Environment & Database Setup (Week 1)
Since you are using Tauri, you need to decide how to handle SQLite. 
*   **Recommendation:** Use the official [Tauri Plugin SQL](https://github.com/tauri-apps/plugins-workspace/tree/v1/plugins/sql). It allows you to run SQL queries directly from JavaScript.

**Immediate Tasks:**
1.  **Initialize Project:** `npm create tauri-app@latest`.
2.  **Install SQL Plugin:** Set up `tauri-plugin-sql` and create your `database.sqlite` file.
3.  **Schema Creation:** Run migrations to create tables:
    *   `questions` (with columns for strand, sub-strand, indicator).
    *   `students` & `houses`.
    *   `quizzes` & `results`.
4.  **GES Data Seed:** Create a JSON file containing the GES Curriculum (Subjects, Strands, and Sub-strands) so the Admin doesn't have to type them manually.

### Phase 2: The "Admin Engine" (Week 2)
Focus on data entry. You cannot test a quiz system without a robust question bank.
1.  **Question Form:** Build a React form using `react-hook-form` to input questions.
2.  **Validation:** Ensure every question is tagged with a **Level** and **Indicator**. This is the "secret sauce" for your weak-area reporting later.
3.  **Question List View:** A searchable table (using Tailwind) to edit or delete questions.

### Phase 3: The "Quiz Runner" (Week 3)
This is the student-facing side.
1.  **Selection Logic:** A function that queries the DB: 
    *   *Example:* `SELECT * FROM questions WHERE subject = 'Science' AND level = 'JHS 2' ORDER BY RANDOM() LIMIT 20`.
2.  **The Interface:** 
    *   Large, clear text (Basic school students need high readability).
    *   A "Next" and "Previous" button.
    *   A visual Timer (lucide-react `Timer` icon).
3.  **State Management:** Use **Zustand** to store the student's answers in memory so they don't lose progress if they accidentally click back.

### Phase 4: Scoring & Analytics (Week 4)
1.  **Auto-Grader:** A utility function that compares `student_answers` vs `correct_answers`.
2.  **Result Persistence:** Save the final score, date, and house ID to the SQLite DB.
3.  **Leaderboard:** A "House Points" dashboard using `recharts` to show which house is winning.

---

### 🛠️ Pro-Tips for "Basic School" UX
*   **Large Buttons:** Make the MCQ options (A, B, C, D) large touch-friendly/click-friendly cards.
*   **Visual Feedback:** Use `sonner` for toast notifications (e.g., "Answer Saved!", "Time is almost up!").
*   **Kiosk Mode:** Use Tauri's window API to make the app **Fullscreen** and prevent students from switching to a browser to look up answers.

### Critical Logic Snippet: The "Weak Area" Finder
This is what will make your system stand out to headteachers. When saving results, group them by indicator:

```javascript
// Example logic for finding weak areas
const analyzePerformance = (answers) => {
  const weaknesses = answers.filter(a => !a.isCorrect).reduce((acc, curr) => {
    acc[curr.indicator] = (acc[curr.indicator] || 0) + 1;
    return acc;
  }, {});
  return weaknesses; // Returns which GES Indicators the student failed most
}
```

### What do you want to build first?
1.  **The Database Schema** (I can provide the SQL code).
2.  **The Question Entry UI** (I can provide the React/Tailwind code).
3.  **The Quiz Timer/Logic** (I can provide the Javascript logic).


## ================================================================================================================================

To implement this in **Tauri** using the `tauri-plugin-sql`, you will need a relational structure that supports the GES curriculum. SQLite is perfect for this.

Here is the complete Database Schema designed for your system.

### 1. The Schema (SQL)

You can run these queries during the app's initialization or via a migration script.

```sql
-- 1. Houses Table (Red, Blue, Green, Yellow)
CREATE TABLE IF NOT EXISTS houses (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    color_code TEXT -- Hex code for UI styling
);

-- 2. Students Table
CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY,
    index_number TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    level TEXT NOT NULL, -- e.g., 'JHS 1', 'Basic 6'
    house_id TEXT,
    FOREIGN KEY (house_id) REFERENCES houses(id)
);

-- 3. Question Bank Table (Curriculum Optimized)
CREATE TABLE IF NOT EXISTS questions (
    id TEXT PRIMARY KEY,
    level TEXT NOT NULL,
    subject TEXT NOT NULL,
    strand TEXT NOT NULL,
    sub_strand TEXT NOT NULL,
    content_standard TEXT, -- e.g., 'B7.1.1.1'
    indicator TEXT,        -- e.g., 'B7.1.1.1.1'
    question_type TEXT DEFAULT 'mcq', -- 'mcq', 'true_false', 'short_answer'
    question_text TEXT NOT NULL,
    options TEXT, -- Stored as a JSON string: ["Option A", "Option B"...]
    correct_answer TEXT NOT NULL,
    marks INTEGER DEFAULT 1,
    difficulty TEXT DEFAULT 'medium', -- 'easy', 'medium', 'hard'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 4. Quizzes Table (Header)
CREATE TABLE IF NOT EXISTS quizzes (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subject TEXT NOT NULL,
    level TEXT NOT NULL,
    duration_minutes INTEGER DEFAULT 30,
    total_questions INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 5. Quiz_Questions (Junction table to link questions to a specific quiz)
CREATE TABLE IF NOT EXISTS quiz_questions (
    quiz_id TEXT,
    question_id TEXT,
    PRIMARY KEY (quiz_id, question_id),
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- 6. Quiz_Attempts (When a student takes a quiz)
CREATE TABLE IF NOT EXISTS quiz_attempts (
    id TEXT PRIMARY KEY,
    student_id TEXT,
    quiz_id TEXT,
    score INTEGER DEFAULT 0,
    percentage REAL DEFAULT 0.0,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id)
);

-- 7. Responses (Granular data for analytics/weak-point detection)
CREATE TABLE IF NOT EXISTS responses (
    id TEXT PRIMARY KEY,
    attempt_id TEXT,
    question_id TEXT,
    selected_option TEXT,
    is_correct BOOLEAN,
    FOREIGN KEY (attempt_id) REFERENCES quiz_attempts(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id)
);
```

---

### 2. Implementation Strategy in Tauri

#### A. Initializing the Connection
In your React app, you’ll interact with the database using the plugin. Create a utility file `src/db/setup.js`:

```javascript
import Database from "tauri-plugin-sql-api";

export async function getDb() {
    // This creates/opens the 'quiz.db' file in the AppData directory
    const db = await Database.load("sqlite:quiz.db");
    return db;
}
```

#### B. Inserting a Question (Example)
Since SQLite doesn't have an array type, you must `JSON.stringify()` the options:

```javascript
const addQuestion = async (q) => {
    const db = await getDb();
    await db.execute(
        `INSERT INTO questions (id, level, subject, strand, sub_strand, question_text, options, correct_answer) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
            crypto.randomUUID(), 
            q.level, 
            q.subject, 
            q.strand, 
            q.subStrand, 
            q.text, 
            JSON.stringify(q.options), // ["Option A", "Option B"]
            q.correctAnswer
        ]
    );
};
```

---

### 3. Why this Schema works for you:

1.  **Indicator-Based Tracking:** By saving the `indicator` in the `questions` table and linking it to the `responses` table, you can generate a report saying: *"This student failed 4 out of 5 questions under indicator B7.1.1.1 (Living Things)."*
2.  **House Logic:** The `houses` table allows you to perform an aggregate query like:
    ```sql
    SELECT h.name, AVG(a.percentage) as avg_score 
    FROM houses h
    JOIN students s ON h.id = s.house_id
    JOIN quiz_attempts a ON s.id = a.student_id
    GROUP BY h.id;
    ```
    This gives you an instant leaderboard for Inter-House competitions.
3.  **Flexible Quizzes:** The `quiz_questions` junction table means you can reuse the same question in a "Weekly Test," a "Mid-Term," and a "Mock Exam" without duplicating the question data.

### Next Step Recommendation:
Would you like the **React Form component** for adding questions (including the logic to handle the GES curriculum dropdowns)?


## ==============================================================================================================================

To implement this in **Tauri** using the `tauri-plugin-sql`, you will need a relational structure that supports the GES curriculum. SQLite is perfect for this.

Here is the complete Database Schema designed for your system.

### 1. The Schema (SQL)

You can run these queries during the app's initialization or via a migration script.

```sql
-- 1. Houses Table (Red, Blue, Green, Yellow)
CREATE TABLE IF NOT EXISTS houses (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    color_code TEXT -- Hex code for UI styling
);

-- 2. Students Table
CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY,
    index_number TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    level TEXT NOT NULL, -- e.g., 'JHS 1', 'Basic 6'
    house_id TEXT,
    FOREIGN KEY (house_id) REFERENCES houses(id)
);

-- 3. Question Bank Table (Curriculum Optimized)
CREATE TABLE IF NOT EXISTS questions (
    id TEXT PRIMARY KEY,
    level TEXT NOT NULL,
    subject TEXT NOT NULL,
    strand TEXT NOT NULL,
    sub_strand TEXT NOT NULL,
    content_standard TEXT, -- e.g., 'B7.1.1.1'
    indicator TEXT,        -- e.g., 'B7.1.1.1.1'
    question_type TEXT DEFAULT 'mcq', -- 'mcq', 'true_false', 'short_answer'
    question_text TEXT NOT NULL,
    options TEXT, -- Stored as a JSON string: ["Option A", "Option B"...]
    correct_answer TEXT NOT NULL,
    marks INTEGER DEFAULT 1,
    difficulty TEXT DEFAULT 'medium', -- 'easy', 'medium', 'hard'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 4. Quizzes Table (Header)
CREATE TABLE IF NOT EXISTS quizzes (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subject TEXT NOT NULL,
    level TEXT NOT NULL,
    duration_minutes INTEGER DEFAULT 30,
    total_questions INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 5. Quiz_Questions (Junction table to link questions to a specific quiz)
CREATE TABLE IF NOT EXISTS quiz_questions (
    quiz_id TEXT,
    question_id TEXT,
    PRIMARY KEY (quiz_id, question_id),
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- 6. Quiz_Attempts (When a student takes a quiz)
CREATE TABLE IF NOT EXISTS quiz_attempts (
    id TEXT PRIMARY KEY,
    student_id TEXT,
    quiz_id TEXT,
    score INTEGER DEFAULT 0,
    percentage REAL DEFAULT 0.0,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id)
);

-- 7. Responses (Granular data for analytics/weak-point detection)
CREATE TABLE IF NOT EXISTS responses (
    id TEXT PRIMARY KEY,
    attempt_id TEXT,
    question_id TEXT,
    selected_option TEXT,
    is_correct BOOLEAN,
    FOREIGN KEY (attempt_id) REFERENCES quiz_attempts(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id)
);
```

---

### 2. Implementation Strategy in Tauri

#### A. Initializing the Connection
In your React app, you’ll interact with the database using the plugin. Create a utility file `src/db/setup.js`:

```javascript
import Database from "tauri-plugin-sql-api";

export async function getDb() {
    // This creates/opens the 'quiz.db' file in the AppData directory
    const db = await Database.load("sqlite:quiz.db");
    return db;
}
```

#### B. Inserting a Question (Example)
Since SQLite doesn't have an array type, you must `JSON.stringify()` the options:

```javascript
const addQuestion = async (q) => {
    const db = await getDb();
    await db.execute(
        `INSERT INTO questions (id, level, subject, strand, sub_strand, question_text, options, correct_answer) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
            crypto.randomUUID(), 
            q.level, 
            q.subject, 
            q.strand, 
            q.subStrand, 
            q.text, 
            JSON.stringify(q.options), // ["Option A", "Option B"]
            q.correctAnswer
        ]
    );
};
```

---

### 3. Why this Schema works for you:

1.  **Indicator-Based Tracking:** By saving the `indicator` in the `questions` table and linking it to the `responses` table, you can generate a report saying: *"This student failed 4 out of 5 questions under indicator B7.1.1.1 (Living Things)."*
2.  **House Logic:** The `houses` table allows you to perform an aggregate query like:
    ```sql
    SELECT h.name, AVG(a.percentage) as avg_score 
    FROM houses h
    JOIN students s ON h.id = s.house_id
    JOIN quiz_attempts a ON s.id = a.student_id
    GROUP BY h.id;
    ```
    This gives you an instant leaderboard for Inter-House competitions.
3.  **Flexible Quizzes:** The `quiz_questions` junction table means you can reuse the same question in a "Weekly Test," a "Mid-Term," and a "Mock Exam" without duplicating the question data.

### Next Step Recommendation:
Would you like the **React Form component** for adding questions (including the logic to handle the GES curriculum dropdowns)?


## ==============================================================================================================================

This step is the "heart" of the Admin side. We will build a **Dynamic Question Entry Form**. 

The most important part here is the **Curriculum Logic**: when a teacher selects a "Subject," the "Strand" dropdown should update. When they select a "Strand," the "Sub-strand" should update.

### 1. The Curriculum Data Structure
First, we need a reference object (this can be moved to a separate `constants.js` file later).

```javascript
// src/data/gesCurriculum.js
export const GES_CURRICULUM = {
  "Integrated Science": {
    strands: {
      "Diversity of Matter": ["Living and Non-living Things", "Materials"],
      "Cycles": ["Earth Science", "Life Cycles"],
    }
  },
  "Mathematics": {
    strands: {
      "Number": ["Whole Numbers", "Fractions", "Ratios"],
      "Algebra": ["Patterns", "Variables"],
    }
  }
};
```

### 2. The Question Entry Component
This component uses `react-hook-form` for validation and `lucide-react` for icons.

```jsx
import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { Save, Plus, Trash2, HelpCircle, BookOpen } from 'lucide-react';
import { GES_CURRICULUM } from '../data/gesCurriculum';

const QuestionEntryForm = ({ onSave }) => {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedStrand, setSelectedStrand] = useState("");

  const { register, handleSubmit, watch, setValue, control, reset, formState: { errors } } = useForm({
    defaultValues: {
      level: 'JHS 1',
      questionType: 'mcq',
      options: ['', '', '', ''],
      difficulty: 'medium'
    }
  });

  // Watch for subject changes to update strands
  const watchSubject = watch("subject");
  const watchStrand = watch("strand");

  const onSubmit = async (data) => {
    // In a real Tauri app, you'd call the DB execute function here
    console.log("Saving to SQLite:", data);
    onSave(data); 
    reset(); // Clear form after success
    alert("Question saved successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-slate-200">
      <div className="flex items-center gap-2 mb-6 border-b pb-4">
        <BookOpen className="text-blue-600" size={24} />
        <h2 className="text-2xl font-bold text-slate-800">Add New Question</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* Row 1: Level & Subject */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Level</label>
            <select {...register("level")} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border">
              <option>JHS 1</option>
              <option>JHS 2</option>
              <option>JHS 3</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Subject</label>
            <select 
              {...register("subject", { required: true })} 
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
              onChange={(e) => {
                setSelectedSubject(e.target.value);
                setValue("strand", ""); // Reset strand when subject changes
              }}
            >
              <option value="">Select Subject</option>
              {Object.keys(GES_CURRICULUM).map(sub => <option key={sub} value={sub}>{sub}</option>)}
            </select>
          </div>
        </div>

        {/* Row 2: Strand & Sub-Strand (Dynamic) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Strand</label>
            <select 
              {...register("strand")} 
              disabled={!watchSubject}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm disabled:bg-slate-50 p-2 border"
            >
              <option value="">Select Strand</option>
              {watchSubject && Object.keys(GES_CURRICULUM[watchSubject]?.strands || {}).map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Sub-Strand</label>
            <select 
              {...register("subStrand")} 
              disabled={!watchStrand}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm disabled:bg-slate-50 p-2 border"
            >
              <option value="">Select Sub-Strand</option>
              {watchStrand && GES_CURRICULUM[watchSubject]?.strands[watchStrand].map(ss => (
                <option key={ss} value={ss}>{ss}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Question Text */}
        <div>
          <label className="block text-sm font-medium text-slate-700">Question Text</label>
          <textarea 
            {...register("questionText", { required: "Question is required" })}
            rows={3}
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
            placeholder="Type your question here..."
          />
          {errors.questionText && <p className="text-red-500 text-xs mt-1">{errors.questionText.message}</p>}
        </div>

        {/* Options (Multiple Choice) */}
        <div className="space-y-3 bg-slate-50 p-4 rounded-lg">
          <label className="block text-sm font-semibold text-slate-800 flex items-center gap-2">
            <HelpCircle size={18} /> Options (Select the correct one)
          </label>
          
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="flex items-center gap-3">
              <input 
                type="radio" 
                value={index}
                {...register("correctAnswer", { required: "Please select the correct answer" })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <input 
                {...register(`options.${index}`, { required: true })}
                placeholder={`Option ${String.fromCharCode(65 + index)}`}
                className="flex-1 rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
              />
            </div>
          ))}
          {errors.correctAnswer && <p className="text-red-500 text-xs mt-1">{errors.correctAnswer.message}</p>}
        </div>

        {/* Indicator & Difficulty */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Content Indicator (e.g. B7.1.1.1.1)</label>
            <input 
              {...register("indicator")} 
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm p-2 border"
              placeholder="Internal tracking code"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Difficulty</label>
            <select {...register("difficulty")} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm p-2 border">
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button 
            type="submit"
            className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Save size={18} />
            Save Question to Bank
          </button>
        </div>
      </form>
    </div>
  );
};

export default QuestionEntryForm;
```

### 3. Key UX Features for Teachers:
1.  **Safety First:** The form prevents submitting a question without a "Correct Answer" marked (via radio buttons).
2.  **Logic-Bound Dropdowns:** It's impossible to select a "Strand" that doesn't belong to the "Subject." This keeps the database clean.
3.  **Visual Grouping:** The options are grouped in a light gray box (`bg-slate-50`) to separate them visually from the curriculum metadata.

### 4. Integration with the Database
To make this work with the SQLite schema we designed earlier, your `onSave` function inside `App.jsx` would look like this:

```javascript
import { getDb } from './db/setup';

const handleSaveQuestion = async (formData) => {
  const db = await getDb();
  const uuid = window.crypto.randomUUID();
  
  // Note: Correct Answer is stored as the value of the selected option
  const correctAnswerText = formData.options[formData.correctAnswer];

  await db.execute(
    `INSERT INTO questions (id, level, subject, strand, sub_strand, indicator, question_text, options, correct_answer, difficulty) 
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
    [
      uuid, 
      formData.level, 
      formData.subject, 
      formData.strand, 
      formData.subStrand, 
      formData.indicator, 
      formData.questionText, 
      JSON.stringify(formData.options), 
      correctAnswerText, 
      formData.difficulty
    ]
  );
};
```

**Next Step?**
Should we build the **Quiz Creation UI** (where you select questions for an exam) or the **Student Quiz Taking Interface**?


## =============================================================================================================================

The **Quiz Creation UI** is a "Composer." It needs to allow teachers to filter the thousands of questions in the bank and select specific ones (or auto-pick them) to form a Quiz.

This interface will handle two things:
1.  **Quiz Settings** (Title, Time limit, Level).
2.  **Question Selection** (A "Bucket" where you add questions from the bank).

### 1. The Quiz Creator Component

```jsx
import React, { useState, useEffect } from 'react';
import { Search, Filter, Clock, Save, FileText, CheckCircle2, Trash2, PlusCircle } from 'lucide-react';

const QuizCreator = ({ availableQuestions, onSave }) => {
  // 1. Quiz Metadata State
  const [quizDetails, setQuizDetails] = useState({
    title: '',
    subject: '',
    level: 'JHS 1',
    duration: 30, // minutes
  });

  // 2. Selection State
  const [selectedQuestionIds, setSelectedQuestionIds] = useState([]);
  const [filter, setFilter] = useState({ subject: '', strand: '', difficulty: '' });

  // Filter the bank based on user selection
  const filteredBank = availableQuestions.filter(q => {
    return (!filter.subject || q.subject === filter.subject) &&
           (!filter.level || q.level === filter.level) &&
           (!filter.difficulty || q.difficulty === filter.difficulty);
  });

  const toggleQuestion = (id) => {
    setSelectedQuestionIds(prev => 
      prev.includes(id) ? prev.filter(qId => qId !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    if (!quizDetails.title || selectedQuestionIds.length === 0) {
      alert("Please provide a title and select at least one question.");
      return;
    }
    onSave({ ...quizDetails, questionIds: selectedQuestionIds });
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 p-6">
      {/* HEADER: Quiz Info */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-1">Quiz Title</label>
            <input 
              type="text" 
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., JHS 2 Science Term 1 Mock"
              value={quizDetails.title}
              onChange={(e) => setQuizDetails({...quizDetails, title: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Time (Mins)</label>
            <div className="flex items-center gap-2 border rounded-md p-2">
              <Clock size={18} className="text-slate-400" />
              <input 
                type="number" 
                className="w-full outline-none"
                value={quizDetails.duration}
                onChange={(e) => setQuizDetails({...quizDetails, duration: e.target.value})}
              />
            </div>
          </div>
          <button 
            onClick={handleSave}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md flex items-center justify-center gap-2 transition-colors"
          >
            <Save size={18} /> Save Quiz
          </button>
        </div>
      </div>

      <div className="flex gap-6 overflow-hidden">
        {/* LEFT: Question Bank Explorer */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
          <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Search size={18} /> Question Bank
            </h3>
            <div className="flex gap-2">
               <select 
                className="text-xs p-1 border rounded"
                onChange={(e) => setFilter({...filter, difficulty: e.target.value})}
               >
                 <option value="">All Difficulties</option>
                 <option value="easy">Easy</option>
                 <option value="medium">Medium</option>
                 <option value="hard">Hard</option>
               </select>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredBank.map(q => (
              <div 
                key={q.id} 
                onClick={() => toggleQuestion(q.id)}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  selectedQuestionIds.includes(q.id) 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-100 px-2 py-0.5 rounded">
                    {q.subject} • {q.level}
                  </span>
                  {selectedQuestionIds.includes(q.id) ? 
                    <CheckCircle2 className="text-blue-600" size={20} /> : 
                    <PlusCircle className="text-slate-300" size={20} />
                  }
                </div>
                <p className="mt-2 text-slate-800 font-medium">{q.question_text}</p>
                <div className="mt-2 text-xs text-slate-500 italic">
                   {q.strand} / {q.sub_strand}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Selected Questions Summary */}
        <div className="w-80 bg-slate-800 text-white rounded-xl shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-700">
            <h3 className="font-bold flex items-center gap-2">
              <FileText size={18} /> Selected ({selectedQuestionIds.length})
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            {selectedQuestionIds.length === 0 && (
              <p className="text-slate-500 text-center mt-10 text-sm">No questions added yet.</p>
            )}
            <div className="space-y-2">
              {selectedQuestionIds.map((id, index) => {
                const q = availableQuestions.find(x => x.id === id);
                return (
                  <div key={id} className="text-sm bg-slate-700 p-3 rounded flex justify-between items-center group">
                    <span className="truncate pr-2">{index + 1}. {q?.question_text}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleQuestion(id); }}
                      className="text-slate-400 hover:text-red-400"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="p-4 bg-slate-900 rounded-b-xl border-t border-slate-700">
             <div className="flex justify-between text-sm mb-2">
                <span>Est. Total Marks:</span>
                <span className="font-bold text-blue-400">{selectedQuestionIds.length}</span>
             </div>
             <div className="flex justify-between text-sm">
                <span>Est. Time:</span>
                <span className="font-bold text-blue-400">{selectedQuestionIds.length * 1.5} mins</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizCreator;
```

### 2. Logic for Database Saving (Tauri Side)

When you click "Save Quiz", you need to perform two operations in a **Transaction** (to ensure if one fails, both fail):

```javascript
const saveQuizToDb = async (quizData) => {
  const db = await getDb();
  const quizId = window.crypto.randomUUID();

  // 1. Insert into 'quizzes' table
  await db.execute(
    "INSERT INTO quizzes (id, title, subject, level, duration_minutes, total_questions) VALUES ($1, $2, $3, $4, $5, $6)",
    [quizId, quizData.title, quizData.subject, quizData.level, quizData.duration, quizData.questionIds.length]
  );

  // 2. Insert into 'quiz_questions' (the links)
  for (const qId of quizData.questionIds) {
    await db.execute(
      "INSERT INTO quiz_questions (quiz_id, question_id) VALUES ($1, $2)",
      [quizId, qId]
    );
  }
};
```

### 3. Key Design Choices:
*   **Dual-Pane Layout:** This is a standard UX pattern for "Selection." The left pane is the library; the right pane is the "Shopping Cart" of questions.
*   **Immediate Feedback:** As the teacher adds questions, the "Est. Time" and "Total Marks" update automatically in the sidebar. 
*   **Visual Indicators:** Selected questions turn blue and get a checkmark, making it easy to scan what's already included.

### Next Step:
Now that we have questions in the bank and a way to create a quiz, we need the **Student Quiz Interface**. This is where the **Timer**, **Question Navigation**, and **Auto-Saving** logic happen. 

Ready to build the **Student Quiz-Taking View**?


## =============================================================================================================================

This is the most critical part of the application. It must be **distraction-free**, **resilient** (save progress if the app closes), and **accessible** for basic school students.

### 1. The Student Quiz Interface Component

```jsx
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Timer, Send, AlertTriangle, CheckCircle } from 'lucide-react';

const StudentQuizInterface = ({ quiz, questions, onFinish }) => {
  // --- STATE ---
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // Stores { questionId: selectedOption }
  const [timeLeft, setTimeLeft] = useState(quiz.duration_minutes * 60);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  // --- TIMER LOGIC ---
  useEffect(() => {
    if (timeLeft <= 0) {
      handleAutoSubmit();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // --- PERSISTENCE LOGIC (Save to local state/DB on every click) ---
  const handleSelect = (option) => {
    const newAnswers = { ...answers, [currentQuestion.id]: option };
    setAnswers(newAnswers);
    // Optional: Call Tauri DB update here to save "Draft" in case of power failure
  };

  const handleAutoSubmit = useCallback(() => {
    if (!isFinished) {
      setIsFinished(true);
      onFinish(answers);
    }
  }, [answers, isFinished, onFinish]);

  // --- FORMAT TIME ---
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (isFinished) return <QuizCompleteView />;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* TOP BAR */}
      <header className="bg-white border-b p-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-800">{quiz.title}</h1>
          <p className="text-sm text-slate-500">{quiz.subject} • Question {currentIndex + 1} of {questions.length}</p>
        </div>
        
        <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xl border-2 ${
          timeLeft < 300 ? 'border-red-500 text-red-600 animate-pulse' : 'border-slate-200 text-slate-700'
        }`}>
          <Timer size={24} />
          {formatTime(timeLeft)}
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row p-4 gap-6 max-w-7xl mx-auto w-full overflow-hidden">
        
        {/* LEFT: Question & Options */}
        <div className="flex-1 space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 min-h-[400px] flex flex-col">
            <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">
               Question {currentIndex + 1}
            </div>
            <h2 className="text-2xl text-slate-800 font-medium mb-8 leading-relaxed">
              {currentQuestion.question_text}
            </h2>

            <div className="grid grid-cols-1 gap-4 mt-auto">
              {JSON.parse(currentQuestion.options).map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(option)}
                  className={`flex items-center p-5 rounded-xl border-2 transition-all text-left group ${
                    answers[currentQuestion.id] === option
                      ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-100'
                      : 'border-slate-100 hover:border-slate-300 bg-white'
                  }`}
                >
                  <span className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold mr-4 ${
                    answers[currentQuestion.id] === option ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-lg text-slate-700">{option}</span>
                </button>
              ))}
            </div>
          </div>

          {/* NAV CONTROLS */}
          <div className="flex justify-between items-center py-4">
            <button
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex(currentIndex - 1)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-600 hover:bg-white disabled:opacity-0 transition-all"
            >
              <ChevronLeft size={20} /> Previous
            </button>

            {currentIndex === questions.length - 1 ? (
              <button
                onClick={() => {if(window.confirm("Submit your quiz?")) handleAutoSubmit()}}
                className="flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 shadow-lg shadow-green-200"
              >
                Submit Quiz <Send size={18} />
              </button>
            ) : (
              <button
                onClick={() => setCurrentIndex(currentIndex + 1)}
                className="flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
              >
                Next Question <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>

        {/* RIGHT: Question Map */}
        <div className="w-full md:w-72 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit">
          <h3 className="font-bold text-slate-800 mb-4">Quiz Map</h3>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(idx)}
                className={`h-10 rounded-md text-xs font-bold transition-all border ${
                  currentIndex === idx ? 'ring-2 ring-blue-500 border-blue-500' : ''
                } ${
                  answers[q.id] ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-400 border-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100">
             <div className="flex items-center gap-2 text-sm text-slate-500">
                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                Answered: {Object.keys(answers).length}
             </div>
             <div className="flex items-center gap-2 text-sm text-slate-500 mt-2">
                <div className="w-3 h-3 bg-white border border-slate-300 rounded-full"></div>
                Remaining: {questions.length - Object.keys(answers).length}
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const QuizCompleteView = () => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
    <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl text-center">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={48} />
      </div>
      <h2 className="text-3xl font-bold text-slate-800 mb-2">Quiz Submitted!</h2>
      <p className="text-slate-500 mb-8">Well done! Your answers have been recorded. You may now call the teacher.</p>
      <button 
        onClick={() => window.location.reload()} // Simple way to reset for next student
        className="w-full py-4 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-900 transition-colors"
      >
        Close System
      </button>
    </div>
  </div>
);

export default StudentQuizInterface;
```

### 2. Implementation Details for Tauri

#### A. Preventing Cheating (The "Lockdown")
To keep students from closing the app or navigating away, you can use Tauri’s window configurations in `tauri.conf.json`:
```json
"windows": [
  {
    "fullscreen": true,
    "resizable": false,
    "alwaysOnTop": true
  }
]
```

#### B. Final Scoring Logic (JS)
When `onFinish` is called, you need to calculate the score before saving to SQLite:

```javascript
const calculateAndSaveResult = async (studentId, quizId, studentAnswers, questions) => {
  let score = 0;
  
  // Compare student answers to the correct ones in the question bank
  const responsesToSave = questions.map(q => {
    const isCorrect = studentAnswers[q.id] === q.correct_answer;
    if (isCorrect) score += 1;
    
    return {
      questionId: q.id,
      selected: studentAnswers[q.id] || null,
      isCorrect: isCorrect
    };
  });

  const percentage = (score / questions.length) * 100;
  const attemptId = window.crypto.randomUUID();

  const db = await getDb();
  
  // 1. Save the Attempt Summary
  await db.execute(
    "INSERT INTO quiz_attempts (id, student_id, quiz_id, score, percentage) VALUES ($1, $2, $3, $4, $5)",
    [attemptId, studentId, quizId, score, percentage]
  );

  // 2. Save detailed responses for "Weak Area" analysis
  for (const resp of responsesToSave) {
    await db.execute(
      "INSERT INTO responses (id, attempt_id, question_id, selected_option, is_correct) VALUES ($1, $2, $3, $4, $5)",
      [window.crypto.randomUUID(), attemptId, resp.questionId, resp.selected, resp.isCorrect]
    );
  }

  return { score, percentage };
};
```

### 3. Key UX Decisions:
1.  **Large Text/Buttons:** JHS/Basic school students benefit from clear, high-contrast layouts.
2.  **The "Quiz Map":** Allows students to jump back and forth easily. If they skip a question, it remains white; once answered, it turns blue.
3.  **The Auto-Submit:** Essential for exams. When the timer hits zero, the `useEffect` triggers the save logic automatically.

**Next Step?**
Should we build the **Results/Analytics Dashboard** (where the teacher sees scores and house rankings)?


## ==========================================================================================================================

This is where the system provides real value to the school. We will build a dashboard that doesn't just show "who passed," but also **"what did they fail?"** (Diagnostic Analysis).

### 1. The Analytics Dashboard Component

This view uses `recharts` for the House Leaderboard and `lucide-react` for status icons.

```jsx
import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie
} from 'recharts';
import { Users, Trophy, AlertCircle, CheckCircle2, BookOpen, TrendingUp } from 'lucide-react';

const ResultsDashboard = ({ quizData, attempts, questions }) => {
  
  // 1. Calculate House Averages for the Chart
  const houseStats = useMemo(() => {
    const stats = {};
    attempts.forEach(attr => {
      const house = attr.house_name || 'Unassigned';
      if (!stats[house]) stats[house] = { name: house, total: 0, count: 0, color: attr.house_color };
      stats[house].total += attr.percentage;
      stats[house].count += 1;
    });
    return Object.values(stats).map(s => ({
      name: s.name,
      avg: Math.round(s.total / s.count),
      color: s.color || '#94a3b8'
    })).sort((a, b) => b.avg - a.avg);
  }, [attempts]);

  // 2. Weak Area Detection (Curriculum Analysis)
  // Finds indicators where average score is below 50%
  const weakAreas = useMemo(() => {
    const indicatorStats = {};
    // This logic assumes you've joined responses with questions in your data fetch
    attempts.forEach(attempt => {
      attempt.responses?.forEach(resp => {
        const key = resp.indicator || 'Unknown';
        if (!indicatorStats[key]) indicatorStats[key] = { correct: 0, total: 0, strand: resp.strand };
        indicatorStats[key].total += 1;
        if (resp.is_correct) indicatorStats[key].correct += 1;
      });
    });

    return Object.entries(indicatorStats)
      .map(([id, data]) => ({
        indicator: id,
        strand: data.strand,
        percent: Math.round((data.correct / data.total) * 100)
      }))
      .filter(item => item.percent < 50)
      .sort((a, b) => a.percent - b.percent);
  }, [attempts]);

  return (
    <div className="p-8 bg-slate-50 min-h-screen space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">{quizData.title}</h1>
          <p className="text-slate-500">Subject: {quizData.subject} | Level: {quizData.level}</p>
        </div>
        <button className="bg-white border border-slate-200 px-4 py-2 rounded-lg shadow-sm hover:bg-slate-50 font-medium">
          Export PDF Report
        </button>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Students" value={attempts.length} icon={<Users className="text-blue-600" />} />
        <StatCard title="Avg. Score" value={`${Math.round(attempts.reduce((acc, curr) => acc + curr.percentage, 0) / attempts.length || 0)}%`} icon={<TrendingUp className="text-green-600" />} />
        <StatCard title="Passed" value={attempts.filter(a => a.percentage >= 50).length} icon={<CheckCircle2 className="text-emerald-600" />} />
        <StatCard title="Needs Review" value={attempts.filter(a => a.percentage < 40).length} icon={<AlertCircle className="text-red-600" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* House Leaderboard Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Trophy className="text-yellow-500" size={20} /> Inter-House Standings (Avg. Score)
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={houseStats} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" width={100} tick={{fill: '#475569', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="avg" radius={[0, 4, 4, 0]} barSize={32}>
                  {houseStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weak Area Detection */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <BookOpen className="text-red-500" size={20} /> Weak Indicators
          </h3>
          <div className="space-y-4">
            {weakAreas.length > 0 ? weakAreas.map((area, i) => (
              <div key={i} className="p-4 bg-red-50 rounded-xl border border-red-100">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-red-600 uppercase tracking-wider">{area.indicator}</span>
                  <span className="text-xs font-bold text-red-700">{area.percent}% Mastery</span>
                </div>
                <p className="text-sm font-medium text-slate-800">{area.strand}</p>
              </div>
            )) : (
              <p className="text-slate-500 text-center py-10">Excellent! No weak areas detected.</p>
            )}
          </div>
        </div>
      </div>

      {/* Student Result Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Student Name</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">House</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-center">Score</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Performance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {attempts.map((student, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-800">{student.full_name}</div>
                  <div className="text-xs text-slate-500">{student.index_number}</div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  <span className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: student.house_color}}></div>
                    {student.house_name}
                  </span>
                </td>
                <td className="px-6 py-4 text-center font-mono font-bold text-slate-700">
                  {student.score} / {quizData.total_questions}
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    student.percentage >= 80 ? 'bg-green-100 text-green-700' :
                    student.percentage >= 50 ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {student.percentage}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex justify-between items-center">
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h4 className="text-2xl font-bold text-slate-900 mt-1">{value}</h4>
    </div>
    <div className="p-3 bg-slate-50 rounded-xl">{icon}</div>
  </div>
);

export default ResultsDashboard;
```

### 2. The Data Join (SQL Logic)
To get the data for this dashboard, you don't just query the `quiz_attempts` table. You need to **JOIN** it with the students and house tables.

```sql
SELECT 
    a.id, a.score, a.percentage, a.completed_at,
    s.full_name, s.index_number,
    h.name as house_name, h.color_code as house_color
FROM quiz_attempts a
JOIN students s ON a.student_id = s.id
JOIN houses h ON s.house_id = h.id
WHERE a.quiz_id = $1
ORDER BY a.percentage DESC
```

### 3. Why this Dashboard is effective:

1.  **House Rivalry:** The horizontal bar chart (sorted by performance) immediately shows which house is dominating academically. This is great for school morale and inter-house competitions.
2.  **Teacher Intervention:** The **"Weak Indicators"** section is the most powerful. Instead of a teacher seeing "Class failed Science," they see "Class failed *Indicator B7.1.1.1.1 (Classifying Matter)*." This tells the teacher exactly what to re-teach on Monday morning.
3.  **Color Coding:** High achievers (Green), average (Blue), and struggling (Red) students are visually separated so the teacher can identify at-risk students instantly.

### Summary of the System
You now have a complete, professional architecture:
1.  **SQLite Schema:** For local, offline data storage.
2.  **Curriculum-Aware Entry:** For adding questions based on GES standards.
3.  **Quiz Creator:** For selecting questions and setting timers.
4.  **Student Interface:** A distraction-free environment with auto-save.
5.  **Analytics Dashboard:** To visualize performance and diagnostic data.

### Final Implementation Suggestion:
Since you're using **Tauri**, I recommend adding a **"Backup/Export"** button that saves the SQLite database to a USB drive or a CSV file. This ensures that even if the computer crashes, the school’s academic records are safe.

**Do you have any specific feature you'd like to refine (e.g., CSV student importing, or BECE grading logic)?**

