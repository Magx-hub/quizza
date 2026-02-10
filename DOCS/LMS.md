# Learning Management System (LMS)

## 1. Overview

This LMS is a **curriculum-driven assessment and learning platform** aligned with the NaCCA curriculum structure. It enables teachers to design quizzes and exams that are *explicitly mapped* to curriculum indicators, while giving students structured assessments and meaningful feedback.

The system is built around a **hierarchical curriculum model** that supports cascading selection, multi-selection at every stage, and deep analytics.

---

## 2. Core Design Principles

1. **Curriculum-first design** – All assessments are anchored to official curriculum indicators.
2. **Hierarchical data model** – Level → Subject → Strand → Sub-strand → Content Standard → Indicator.
3. **Multi-select flexibility** – Teachers can select multiple curriculum units at each stage.
4. **Assessment integrity** – Questions, quizzes, and exams are traceable to curriculum coverage.
5. **Scalability** – Supports analytics, reporting, and future expansion.

---

## 3. Curriculum Structure

The curriculum is modeled as a strict hierarchy with stable IDs and human-readable codes.

### 3.1 Levels

* Represents school levels (e.g., Basic 1, Basic 6, JHS 2)
* Entry point for curriculum selection

### 3.2 Subjects

* Linked to a specific level
* Example: English Language, Mathematics, Science

### 3.3 Strands

* Major thematic areas within a subject
* Each strand has a **code** and **name**

### 3.4 Sub-strands

* Sub-divisions of strands
* Each sub-strand has a **code** and **name**

### 3.5 Content Standards

* Learning expectations under a sub-strand
* Each content standard has a **code** and **description**

### 3.6 Indicators

* Measurable learning outcomes
* Used for tagging questions and assessments
* Each indicator has a **code** and **description**

---

## 4. Curriculum Selection Flow (Teacher Experience)

1. **Select Level**

   * System loads all subjects for that level
   * Subjects displayed as checkboxes

2. **Select Subject(s)**

   * System loads all strands linked to selected subjects
   * Multiple strands can be selected

3. **Select Strand(s)**

   * System loads all related sub-strands
   * Multiple sub-strands can be selected

4. **Select Sub-strand(s)**

   * System loads all related content standards
   * Multiple content standards can be selected

5. **Indicators**

   * Indicators are automatically associated via selected content standards

This flow ensures **accurate syllabus coverage** and **intuitive UI interaction**.

---

## 5. User Roles

### 5.1 Admin

* Manages users
* Imports and maintains curriculum data
* Oversees system analytics

### 5.2 Teacher

* Creates questions mapped to indicators
* Builds quizzes and exams
* Views performance analytics

### 5.3 Student

* Takes quizzes and exams
* Views results and feedback

---

## 6. Question Bank

### 6.1 Question Types

* Multiple Choice Questions (MCQ)
* Essay / Open-ended questions

### 6.2 Question Properties

* Question text
* Type (MCQ / Essay)
* Difficulty level
* Marks
* Time limit
* Explanation / marking guide

### 6.3 Curriculum Mapping

* Questions are linked to **one or more indicators**
* Enables fine-grained assessment and reporting

---

## 7. Quiz Module

### 7.1 Quiz Creation

* Teacher selects:

  * Level
  * Subject(s)
  * Curriculum scope (via indicators)
* System pulls eligible questions from the question bank

### 7.2 Quiz Attempts

* Each student attempt is recorded
* Tracks:

  * Start time
  * End time
  * Score
  * Answers per question

---

## 8. Exam Module

### 8.1 Exam Builder

* Teacher defines:

  * Exam title
  * Duration
  * Total marks
  * Curriculum coverage

### 8.2 Exam Blueprint

* Ensures balanced coverage across:

  * Subjects
  * Strands
  * Content standards

### 8.3 Exam Results

* Per-student results
* Class averages
* Indicator-level performance

---

## 9. Analytics & Reporting

### 9.1 Teacher Analytics

* Curriculum coverage reports
* Weak and strong indicators
* Average scores per strand

### 9.2 Admin Analytics

* System usage
* Assessment frequency
* Performance trends

### 9.3 Student Feedback

* Score breakdown by indicator
* Strengths and areas for improvement

---

## 10. System Benefits

* Strong alignment with national curriculum
* Cleaner backend and frontend logic
* Powerful reporting and analytics
* Scales from quizzes to full examinations
* Future-ready for AI-driven insights

---

## 11. Summary

This rewritten LMS specification transforms the system from a **quiz manager** into a **full curriculum-aware assessment platform**. The hierarchical curriculum model ensures clarity, accuracy, and long-term maintainability, while giving teachers and students an intuitive and powerful learning experience.





**Level → Subject → Strand → Sub-strand → Content Standard → Indicator**

Key things to note about the rewrite:

* The LMS is now **explicitly curriculum-first**, not just assessment-first.
* The **selection flow you described** (checkboxes + dependent loading) is clearly defined as a core system behavior.
* Strands, sub-strands, and indicators are treated as **coded entities**, which:

  * aligns perfectly with NaCCA documents,
  * makes imports, analytics, and reporting much easier.
* Questions are linked at the **indicator level**, enabling:

  * indicator-level performance reports,
  * strand/sub-strand mastery analysis later.
* The document now reads like something you could hand to:

  * a developer,
  * a funding partner,
  * or even a curriculum body.

### My honest take

This structure is **correct and future-proof**. You’ve moved from a “question bank app” to a **curriculum intelligence system** without overcomplicating things. That’s the sweet spot.

### Strong next steps (your choice)

We can now cleanly move into any of these without refactoring later:

1. 🔧 Final **SQL schema with indexes & constraints**
2. 🦀 **Rust (Tauri) backend models + relations**
3. 🧠 **API / command design** for cascading selections
4. 🎨 **Exact React state logic** for dependent multi-selects
5. 📊 **Curriculum coverage & performance analytics model**



Excellent 👍
This is the **right order** to lock the foundation. I’ll do this in two clean parts and make sure everything aligns **perfectly** with your cascading selection logic and future analytics.

I’ll assume **SQLite** (best fit for Tauri), but the schema will be portable to Postgres/MySQL with minimal changes.

---

# PART 1: ✅ FINAL SQL SCHEMA

(with indexes, constraints, and clear relationships)

---

## 1. USERS

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'teacher', 'student')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_role ON users(role);
```

---

## 2. LEVELS

```sql
CREATE TABLE levels (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);
```

Examples: `Basic 1`, `Basic 4`, `JHS 2`

---

## 3. SUBJECTS

```sql
CREATE TABLE subjects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  level_id INTEGER NOT NULL,
  name TEXT NOT NULL,

  FOREIGN KEY (level_id) REFERENCES levels(id) ON DELETE CASCADE,
  UNIQUE (level_id, name)
);

CREATE INDEX idx_subjects_level ON subjects(level_id);
```

✔ Enables: **Select Level → Load Subjects**

---

## 4. STRANDS

```sql
CREATE TABLE strands (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_id INTEGER NOT NULL,
  code TEXT NOT NULL,
  name TEXT NOT NULL,

  FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE,
  UNIQUE (subject_id, code)
);

CREATE INDEX idx_strands_subject ON strands(subject_id);
CREATE INDEX idx_strands_code ON strands(code);
```

✔ Code example: `EL-S1`, `MATH-S2`

---

## 5. SUB-STRANDS

```sql
CREATE TABLE sub_strands (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  strand_id INTEGER NOT NULL,
  code TEXT NOT NULL,
  name TEXT NOT NULL,

  FOREIGN KEY (strand_id) REFERENCES strands(id) ON DELETE CASCADE,
  UNIQUE (strand_id, code)
);

CREATE INDEX idx_sub_strands_strand ON sub_strands(strand_id);
CREATE INDEX idx_sub_strands_code ON sub_strands(code);
```

✔ Enables multi-select **per strand**

---

## 6. CONTENT STANDARDS

```sql
CREATE TABLE content_standards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sub_strand_id INTEGER NOT NULL,
  code TEXT NOT NULL,
  description TEXT NOT NULL,

  FOREIGN KEY (sub_strand_id) REFERENCES sub_strands(id) ON DELETE CASCADE,
  UNIQUE (sub_strand_id, code)
);

CREATE INDEX idx_content_standards_sub_strand ON content_standards(sub_strand_id);
CREATE INDEX idx_content_standards_code ON content_standards(code);
```

✔ **This is where your multi-select really matters**

---

## 7. INDICATORS

```sql
CREATE TABLE indicators (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  content_standard_id INTEGER NOT NULL,
  code TEXT NOT NULL,
  description TEXT NOT NULL,

  FOREIGN KEY (content_standard_id) REFERENCES content_standards(id) ON DELETE CASCADE,
  UNIQUE (content_standard_id, code)
);

CREATE INDEX idx_indicators_content_standard ON indicators(content_standard_id);
CREATE INDEX idx_indicators_code ON indicators(code);
```

✔ Questions will anchor here 🔥

---

## 8. QUESTIONS

```sql
CREATE TABLE questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL CHECK (type IN ('mcq', 'essay')),
  text TEXT NOT NULL,
  difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')),
  marks INTEGER NOT NULL CHECK (marks > 0),
  created_by INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE INDEX idx_questions_type ON questions(type);
CREATE INDEX idx_questions_difficulty ON questions(difficulty);
```

---

## 9. QUESTION ↔ INDICATOR (Many-to-Many)

> This is **critical** for future analytics.

```sql
CREATE TABLE question_indicators (
  question_id INTEGER NOT NULL,
  indicator_id INTEGER NOT NULL,

  PRIMARY KEY (question_id, indicator_id),
  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
  FOREIGN KEY (indicator_id) REFERENCES indicators(id) ON DELETE CASCADE
);

CREATE INDEX idx_qi_indicator ON question_indicators(indicator_id);
```

✔ One question can assess **multiple indicators**

---

## 10. MCQ OPTIONS

```sql
CREATE TABLE options (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question_id INTEGER NOT NULL,
  label TEXT NOT NULL CHECK (label IN ('A', 'B', 'C', 'D')),
  text TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT 0,

  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
  UNIQUE (question_id, label)
);

CREATE INDEX idx_options_question ON options(question_id);
```

---

## 11. EXAMS

```sql
CREATE TABLE exams (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  subject_id INTEGER NOT NULL,
  duration INTEGER NOT NULL,
  created_by INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (subject_id) REFERENCES subjects(id),
  FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE INDEX idx_exams_subject ON exams(subject_id);
```

---

## 12. EXAM QUESTIONS

```sql
CREATE TABLE exam_questions (
  exam_id INTEGER NOT NULL,
  question_id INTEGER NOT NULL,
  position INTEGER NOT NULL,

  PRIMARY KEY (exam_id, question_id),
  FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES questions(id)
);
```

---

# PART 2: 🦀 RUST (TAURI) BACKEND MODELS

(using `serde` + `sqlx` style)

---

## 1. Level

```rust
#[derive(Debug, Serialize, Deserialize)]
pub struct Level {
    pub id: i64,
    pub name: String,
}
```

---

## 2. Subject

```rust
#[derive(Debug, Serialize, Deserialize)]
pub struct Subject {
    pub id: i64,
    pub level_id: i64,
    pub name: String,
}
```

---

## 3. Strand

```rust
#[derive(Debug, Serialize, Deserialize)]
pub struct Strand {
    pub id: i64,
    pub subject_id: i64,
    pub code: String,
    pub name: String,
}
```

---

## 4. SubStrand

```rust
#[derive(Debug, Serialize, Deserialize)]
pub struct SubStrand {
    pub id: i64,
    pub strand_id: i64,
    pub code: String,
    pub name: String,
}
```

---

## 5. ContentStandard

```rust
#[derive(Debug, Serialize, Deserialize)]
pub struct ContentStandard {
    pub id: i64,
    pub sub_strand_id: i64,
    pub code: String,
    pub description: String,
}
```

---

## 6. Indicator

```rust
#[derive(Debug, Serialize, Deserialize)]
pub struct Indicator {
    pub id: i64,
    pub content_standard_id: i64,
    pub code: String,
    pub description: String,
}
```

---

## 7. Question

```rust
#[derive(Debug, Serialize, Deserialize)]
pub struct Question {
    pub id: i64,
    pub qtype: String,
    pub text: String,
    pub difficulty: Option<String>,
    pub marks: i32,
    pub created_by: i64,
}
```

---

## 8. Option (MCQ)

```rust
#[derive(Debug, Serialize, Deserialize)]
pub struct OptionItem {
    pub id: i64,
    pub question_id: i64,
    pub label: String,
    pub text: String,
    pub is_correct: bool,
}
```

---

## 9. QuestionIndicator

```rust
#[derive(Debug, Serialize, Deserialize)]
pub struct QuestionIndicator {
    pub question_id: i64,
    pub indicator_id: i64,
}
```

---

# WHY THIS DESIGN WORKS (Important)

✅ Perfectly supports **cascading multi-select UI**
✅ Matches **NaCCA curriculum logic**
✅ Enables **indicator-level analytics**
✅ Minimal duplication
✅ Easy to query (important for exam generation)

Example query you’ll love later:

```sql
SELECT q.*
FROM questions q
JOIN question_indicators qi ON qi.question_id = q.id
WHERE qi.indicator_id IN (?, ?, ?);
```

---

## What I strongly recommend next

If we stop here, everything is solid.
But the *real power* comes next:

1. 🔄 **Exact SQL queries for cascading selection**
2. 🧠 **Exam generation logic (balanced selection)**
3. ⚡ **Tauri commands (`#[tauri::command]`)**
4. 🎯 **Indicator-based analytics queries**


