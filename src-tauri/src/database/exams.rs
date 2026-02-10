use crate::database::{Database, DbResult};
use crate::models::exam::Exam;
use rusqlite::params;

impl Database {
    pub fn create_exam(
        &self,
        title: &str,
        subject_id: i64,
        duration: i32,
        created_by: i64,
    ) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare(
            "INSERT INTO exams (title, subject_id, duration, created_by) VALUES (?, ?, ?, ?)",
        )?;
        let result = stmt.insert(params![title, subject_id, duration, created_by])?;
        Ok(result)
    }

    pub fn create_exam_extended(
        &self,
        title: &str,
        subject_id: i64,
        duration: i32,
        total_marks: Option<i32>,
        instructions: Option<&str>,
        status: Option<&str>,
        created_by: i64,
    ) -> DbResult<i64> {
        let conn = self.get_connection()?;
        let st = status.unwrap_or("draft");
        let mut stmt = conn.prepare("INSERT INTO exams (title, subject_id, duration, total_marks, instructions, status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)")?;
        let result = stmt.insert(params![
            title,
            subject_id,
            duration,
            total_marks,
            instructions,
            st,
            created_by
        ])?;
        Ok(result)
    }

    pub fn get_exams(&self) -> DbResult<Vec<Exam>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, title, subject_id, duration, total_marks, instructions, status, created_by, created_at FROM exams ORDER BY id DESC")?;
        let exam_iter = stmt.query_map(params![], |row| {
            Ok(Exam {
                id: row.get(0)?,
                title: row.get(1)?,
                subject_id: row.get(2)?,
                duration: row.get(3)?,
                total_marks: row.get(4)?,
                instructions: row.get(5)?,
                status: row.get(6)?,
                created_by: row.get(7)?,
                created_at: row.get(8)?,
            })
        })?;

        let mut exams = Vec::new();
        for exam in exam_iter {
            exams.push(exam?);
        }

        Ok(exams)
    }

    pub fn get_exams_by_subject(&self, subject_id: i64) -> DbResult<Vec<Exam>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, title, subject_id, duration, total_marks, instructions, status, created_by, created_at FROM exams WHERE subject_id = ? ORDER BY id DESC")?;
        let exam_iter = stmt.query_map(params![subject_id], |row| {
            Ok(Exam {
                id: row.get(0)?,
                title: row.get(1)?,
                subject_id: row.get(2)?,
                duration: row.get(3)?,
                total_marks: row.get(4)?,
                instructions: row.get(5)?,
                status: row.get(6)?,
                created_by: row.get(7)?,
                created_at: row.get(8)?,
            })
        })?;

        let mut exams = Vec::new();
        for exam in exam_iter {
            exams.push(exam?);
        }

        Ok(exams)
    }

    pub fn get_exams_by_user(&self, user_id: i64) -> DbResult<Vec<Exam>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, title, subject_id, duration, total_marks, instructions, status, created_by, created_at FROM exams WHERE created_by = ? ORDER BY id DESC")?;
        let exam_iter = stmt.query_map(params![user_id], |row| {
            Ok(Exam {
                id: row.get(0)?,
                title: row.get(1)?,
                subject_id: row.get(2)?,
                duration: row.get(3)?,
                total_marks: row.get(4)?,
                instructions: row.get(5)?,
                status: row.get(6)?,
                created_by: row.get(7)?,
                created_at: row.get(8)?,
            })
        })?;

        let mut exams = Vec::new();
        for exam in exam_iter {
            exams.push(exam?);
        }

        Ok(exams)
    }

    pub fn get_exams_by_level(&self, level_name: &str) -> DbResult<Vec<Exam>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("
            SELECT e.id, e.title, e.subject_id, e.duration, e.total_marks, e.instructions, e.status, e.created_by, e.created_at 
            FROM exams e
            JOIN subjects s ON e.subject_id = s.id
            JOIN levels l ON s.level_id = l.id
            WHERE l.name = ?
            ORDER BY e.id DESC
        ")?;
        
        let exam_iter = stmt.query_map(params![level_name], |row| {
            Ok(Exam {
                id: row.get(0)?,
                title: row.get(1)?,
                subject_id: row.get(2)?,
                duration: row.get(3)?,
                total_marks: row.get(4)?,
                instructions: row.get(5)?,
                status: row.get(6)?,
                created_by: row.get(7)?,
                created_at: row.get(8)?,
            })
        })?;

        let mut exams = Vec::new();
        for exam in exam_iter {
            exams.push(exam?);
        }

        Ok(exams)
    }

    pub fn get_published_exams(&self) -> DbResult<Vec<Exam>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("
            SELECT id, title, subject_id, duration, total_marks, instructions, status, created_by, created_at 
            FROM exams 
            WHERE status IN ('published', 'active')
            ORDER BY id DESC
        ")?;
        
        let exam_iter = stmt.query_map(params![], |row| {
            Ok(Exam {
                id: row.get(0)?,
                title: row.get(1)?,
                subject_id: row.get(2)?,
                duration: row.get(3)?,
                total_marks: row.get(4)?,
                instructions: row.get(5)?,
                status: row.get(6)?,
                created_by: row.get(7)?,
                created_at: row.get(8)?,
            })
        })?;

        let mut exams = Vec::new();
        for exam in exam_iter {
            exams.push(exam?);
        }

        Ok(exams)
    }

    pub fn get_exam(&self, exam_id: i64) -> DbResult<Exam> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, title, subject_id, duration, total_marks, instructions, status, created_by, created_at FROM exams WHERE id = ?")?;
        let exam = stmt.query_row(params![exam_id], |row| {
            Ok(Exam {
                id: row.get(0)?,
                title: row.get(1)?,
                subject_id: row.get(2)?,
                duration: row.get(3)?,
                total_marks: row.get(4)?,
                instructions: row.get(5)?,
                status: row.get(6)?,
                created_by: row.get(7)?,
                created_at: row.get(8)?,
            })
        })?;

        Ok(exam)
    }

    pub fn update_exam(
        &self,
        exam_id: i64,
        title: &str,
        subject_id: i64,
        duration: i32,
    ) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt =
            conn.prepare("UPDATE exams SET title = ?, subject_id = ?, duration = ? WHERE id = ?")?;
        stmt.execute(params![title, subject_id, duration, exam_id])?;
        Ok(())
    }

    pub fn update_exam_extended(
        &self,
        exam_id: i64,
        title: &str,
        subject_id: i64,
        duration: i32,
        total_marks: Option<i32>,
        instructions: Option<&str>,
    ) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE exams SET title = ?, subject_id = ?, duration = ?, total_marks = ?, instructions = ? WHERE id = ?")?;
        stmt.execute(params![
            title,
            subject_id,
            duration,
            total_marks,
            instructions,
            exam_id
        ])?;
        Ok(())
    }

    pub fn delete_exam(&self, exam_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM exams WHERE id = ?")?;
        stmt.execute(params![exam_id])?;
        Ok(())
    }

    pub fn get_exam_with_questions(
        &self,
        exam_id: i64,
    ) -> DbResult<crate::models::exam::ExamWithQuestions> {
        let exam = self.get_exam(exam_id)?;

        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("
            SELECT q.id, q.type, q.text, q.difficulty, q.marks, q.created_by, q.curriculum_code, q.subject, q.strand, q.sub_strand, q.content_standard, q.indicator, q.image_path
            FROM questions q
            JOIN exam_questions eq ON q.id = eq.question_id
            WHERE eq.exam_id = ?
            ORDER BY eq.position
        ")?;

        let question_iter = stmt.query_map(params![exam_id], |row| {
            Ok(crate::models::question::Question {
                id: row.get(0)?,
                qtype: row.get(1)?,
                text: row.get(2)?,
                difficulty: row.get(3)?,
                marks: row.get(4)?,
                created_by: row.get(5)?,
                curriculum_code: row.get(6)?,
                subject: row.get(7)?,
                strand: row.get(8)?,
                sub_strand: row.get(9)?,
                content_standard: row.get(10)?,
                indicator: row.get(11)?,
                image_path: row.get(12)?,
                options: None,
                correct_answer: None,
            })
        })?;

        let mut questions = Vec::new();
        for question_res in question_iter {
            let mut q = question_res?;
            
            // Fetch options for each question
            let mut opt_stmt = conn.prepare("SELECT id, question_id, label, text, is_correct FROM options WHERE question_id = ? ORDER BY label")?;
            let options = opt_stmt.query_map(params![q.id], |opt_row| {
                Ok(crate::models::option_item::OptionItem {
                    id: opt_row.get(0)?,
                    question_id: opt_row.get(1)?,
                    label: opt_row.get(2)?,
                    text: opt_row.get(3)?,
                    is_correct: opt_row.get(4)?,
                })
            })?.collect::<Result<Vec<_>, _>>()?;
            
            if !options.is_empty() {
                q.options = Some(options);
            }
            
            questions.push(q);
        }

        Ok(crate::models::exam::ExamWithQuestions { exam, questions })
    }
    pub fn update_exam_status(&self, exam_id: i64, status: &str) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("UPDATE exams SET status = ? WHERE id = ?")?;
        stmt.execute(params![status, exam_id])?;
        Ok(())
    }

    pub fn duplicate_exam(&self, exam_id: i64) -> DbResult<i64> {
        let exam_with_questions = self.get_exam_with_questions(exam_id)?;
        let exam = exam_with_questions.exam;
        let questions = exam_with_questions.questions;

        let new_title = format!("{} (Copy)", exam.title);
        
        // Use a transaction for the entire duplication process
        self.transaction(|tx| {
            // 1. Insert new exam
            tx.execute(
                "INSERT INTO exams (title, subject_id, duration, total_marks, instructions, status, created_by) 
                 VALUES (?, ?, ?, ?, ?, 'draft', ?)",
                params![
                    new_title,
                    exam.subject_id,
                    exam.duration,
                    exam.total_marks,
                    exam.instructions,
                    exam.created_by
                ],
            )?;
            
            let new_exam_id = tx.last_insert_rowid();

            // 2. Associate same questions with new exam
            let mut stmt = tx.prepare(
                "INSERT INTO exam_questions (exam_id, question_id, position) VALUES (?, ?, ?)"
            )?;
            
            for (idx, q) in questions.iter().enumerate() {
                stmt.execute(params![new_exam_id, q.id, (idx + 1) as i32])?;
            }

            Ok(new_exam_id)
        })
    }
}
