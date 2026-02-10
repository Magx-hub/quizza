use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::question::Question;

impl Database {
    pub fn create_question(
        &self, 
        qtype: &str, 
        text: &str, 
        difficulty: Option<&str>, 
        marks: i32, 
        created_by: i64,
        curriculum_code: Option<&str>,
        subject: Option<&str>,
        strand: Option<&str>,
        sub_strand: Option<&str>,
        content_standard: Option<&str>,
        indicator: Option<&str>,
        indicator_id: Option<i64>,
        options: Vec<String>,
        correct_answer: i32,
        image_path: Option<&str>
    ) -> DbResult<i64> {
        self.transaction(|tx| {
            let mut stmt = tx.prepare("INSERT INTO questions (type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator, image_path) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")?;
            let question_id = stmt.insert(params![qtype, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator, image_path])?;
            
            let labels = ["A", "B", "C", "D"];
            let mut opt_stmt = tx.prepare("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, ?, ?, ?)")?;
            
            for (i, opt_text) in options.iter().enumerate() {
                if i >= labels.len() { break; }
                let is_correct = if i as i32 == correct_answer { true } else { false };
                opt_stmt.execute(params![question_id, labels[i], opt_text, is_correct])?;
            }
            
            if let Some(ind_id) = indicator_id {
                let mut qi_stmt = tx.prepare("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)")?;
                qi_stmt.execute(params![question_id, ind_id])?;
            }

            Ok(question_id)
        })
    }

    pub fn create_questions_bulk(&self, questions: Vec<crate::models::question::CreateQuestionDto>) -> DbResult<i64> {
        self.transaction(|tx| {
            let mut stmt = tx.prepare("INSERT INTO questions (type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator, image_path) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")?;
            let mut opt_stmt = tx.prepare("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, ?, ?, ?)")?;
            let labels = ["A", "B", "C", "D"];
            
            let mut count = 0;

            for q in questions {
                let question_id = stmt.insert(params![
                    q.qtype, 
                    q.text, 
                    q.difficulty, 
                    q.marks, 
                    q.created_by, 
                    q.curriculum_code, 
                    q.subject, 
                    q.strand, 
                    q.sub_strand, 
                    q.content_standard, 
                    q.indicator,
                    q.image_path
                ])?;
                
                for (i, opt_text) in q.options.iter().enumerate() {
                    if i >= labels.len() { break; }
                    let is_correct = if i as i32 == q.correct_answer { true } else { false };
                    opt_stmt.execute(params![question_id, labels[i], opt_text, is_correct])?;
                }

                if let Some(ind_id) = q.indicator_id {
                    let mut qi_stmt_insert = tx.prepare("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)")?;
                    qi_stmt_insert.execute(params![question_id, ind_id])?;
                }
                count += 1;
            }
            
            Ok(count)
        })
    }

    pub fn get_questions(&self) -> DbResult<Vec<Question>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator, image_path FROM questions ORDER BY id")?;
        let question_iter = stmt.query_map(params![], |row| {
            Ok(Question {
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
        for question in question_iter {
            questions.push(question?);
        }

        Ok(questions)
    }

    pub fn get_questions_by_type(&self, qtype: &str) -> DbResult<Vec<Question>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator, image_path FROM questions WHERE type = ? ORDER BY id")?;
        let question_iter = stmt.query_map(params![qtype], |row| {
            Ok(Question {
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
        for question in question_iter {
            questions.push(question?);
        }

        Ok(questions)
    }

    pub fn get_questions_by_difficulty(&self, difficulty: &str) -> DbResult<Vec<Question>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator, image_path FROM questions WHERE difficulty = ? ORDER BY id")?;
        let question_iter = stmt.query_map(params![difficulty], |row| {
            Ok(Question {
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
        for question in question_iter {
            questions.push(question?);
        }

        Ok(questions)
    }

    pub fn get_questions_by_user(&self, user_id: i64) -> DbResult<Vec<Question>> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator, image_path FROM questions WHERE created_by = ? ORDER BY id")?;
        let question_iter = stmt.query_map(params![user_id], |row| {
            Ok(Question {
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
        for question in question_iter {
            questions.push(question?);
        }

        Ok(questions)
    }

    pub fn get_questions_by_indicator(&self, indicator_id: i64, page: i64, limit: i64) -> DbResult<crate::models::question::PaginatedQuestions> {
        let conn = self.get_connection()?;
        
        // Get total count
        let mut count_stmt = conn.prepare("
            SELECT COUNT(q.id)
            FROM questions q
            JOIN question_indicators qi ON q.id = qi.question_id
            WHERE qi.indicator_id = ?
        ")?;
        let total: i64 = count_stmt.query_row(params![indicator_id], |row| row.get(0))?;

        // Get paginated items
        let offset = (page - 1) * limit;
        let mut stmt = conn.prepare("
            SELECT q.id, q.type, q.text, q.difficulty, q.marks, q.created_by, q.curriculum_code, q.subject, q.strand, q.sub_strand, q.content_standard, q.indicator, q.image_path
            FROM questions q
            JOIN question_indicators qi ON q.id = qi.question_id
            WHERE qi.indicator_id = ?
            ORDER BY q.id DESC
            LIMIT ? OFFSET ?
        ")?;
        
        let question_iter = stmt.query_map(params![indicator_id, limit, offset], |row| {
            Ok(Question {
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
        for question in question_iter {
            questions.push(question?);
        }

        Ok(crate::models::question::PaginatedQuestions {
            questions,
            total,
        })
    }

    pub fn get_question(&self, question_id: i64) -> DbResult<Question> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("SELECT id, type, text, difficulty, marks, created_by, curriculum_code, subject, strand, sub_strand, content_standard, indicator, image_path FROM questions WHERE id = ?")?;
        let mut question = stmt.query_row(params![question_id], |row| {
            Ok(Question {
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

        // Fetch options
        let mut opt_stmt = conn.prepare("SELECT id, question_id, label, text, is_correct FROM options WHERE question_id = ? ORDER BY label")?;
        let options_iter = opt_stmt.query_map(params![question_id], |row| {
            Ok(crate::models::option_item::OptionItem {
                id: row.get(0)?,
                question_id: row.get(1)?,
                label: row.get(2)?,
                text: row.get(3)?,
                is_correct: row.get(4)?,
            })
        })?;

        let mut options_vec = Vec::new();
        let mut correct_ans = 0;
        let mut found_correct = false;

        for (i, opt) in options_iter.enumerate() {
            let opt_item = opt?;
            if opt_item.is_correct {
                correct_ans = i as i32;
                found_correct = true;
            }
            options_vec.push(opt_item);
        }

        question.options = Some(options_vec);
        if found_correct {
            question.correct_answer = Some(correct_ans);
        } else {
             question.correct_answer = Some(0);
        }

        Ok(question)
    }

    pub fn search_questions_for_exam(
        &self,
        subject_id: Option<i64>,
        strand_ids: Vec<i64>,
        sub_strand_ids: Vec<i64>,
        difficulty: Option<&str>,
        qtype: Option<&str>,
        strand_text: Option<&str>,
        sub_strand_text: Option<&str>,
        content_standard_text: Option<&str>,
        page: i64,
        limit: i64
    ) -> DbResult<crate::models::question::PaginatedQuestions> {
        let conn = self.get_connection()?;
        
        let mut query = String::from("SELECT DISTINCT q.id, q.type, q.text, q.difficulty, q.marks, q.created_by, q.curriculum_code, q.subject, q.strand, q.sub_strand, q.content_standard, q.indicator, q.image_path FROM questions q");
        let mut count_query = String::from("SELECT COUNT(DISTINCT q.id) FROM questions q");
        
        let mut join_clause = String::new();
        let mut where_clause = String::from(" WHERE 1=1");

        // Hierarchy joins if needed for IDs
        if subject_id.is_some() || !strand_ids.is_empty() || !sub_strand_ids.is_empty() {
            join_clause.push_str(" JOIN question_indicators qi ON q.id = qi.question_id");
            join_clause.push_str(" JOIN indicators ind ON qi.indicator_id = ind.id");
            join_clause.push_str(" JOIN content_standards cs ON ind.content_standard_id = cs.id");
            join_clause.push_str(" JOIN sub_strands ss ON cs.sub_strand_id = ss.id");
            join_clause.push_str(" JOIN strands s ON ss.strand_id = s.id");
            
            if let Some(sid) = subject_id {
                where_clause.push_str(&format!(" AND s.subject_id = {}", sid));
            }
            
            if !strand_ids.is_empty() {
                let ids: Vec<String> = strand_ids.iter().map(|id| id.to_string()).collect();
                where_clause.push_str(&format!(" AND s.id IN ({})", ids.join(",")));
            }
            
            if !sub_strand_ids.is_empty() {
                let ids: Vec<String> = sub_strand_ids.iter().map(|id| id.to_string()).collect();
                where_clause.push_str(&format!(" AND ss.id IN ({})", ids.join(",")));
            }
        }

        query.push_str(&join_clause);
        count_query.push_str(&join_clause);
        
        // Text filters
        if let Some(diff) = difficulty {
            if !diff.is_empty() {
                where_clause.push_str(&format!(" AND q.difficulty = '{}'", diff));
            }
        }
        
        if let Some(qt) = qtype {
            if !qt.is_empty() {
                where_clause.push_str(&format!(" AND q.type = '{}'", qt));
            }
        }
        
        if let Some(strand) = strand_text {
            if !strand.is_empty() {
                where_clause.push_str(&format!(" AND q.strand LIKE '%{}%'", strand));
            }
        }
        
        if let Some(sub_strand) = sub_strand_text {
            if !sub_strand.is_empty() {
                where_clause.push_str(&format!(" AND q.sub_strand LIKE '%{}%'", sub_strand));
            }
        }
        
        if let Some(content_std) = content_standard_text {
            if !content_std.is_empty() {
                where_clause.push_str(&format!(" AND q.content_standard LIKE '%{}%'", content_std));
            }
        }

        query.push_str(&where_clause);
        count_query.push_str(&where_clause);
        
        let total: i64 = conn.query_row(&count_query, params![], |row| row.get(0))?;
        
        let offset = (page - 1) * limit;
        query.push_str(" ORDER BY q.id DESC LIMIT ? OFFSET ?");
        
        let mut stmt = conn.prepare(&query)?;
        let question_iter = stmt.query_map(params![limit, offset], |row| {
            Ok(Question {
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
        for question in question_iter {
            questions.push(question?);
        }

        Ok(crate::models::question::PaginatedQuestions { questions, total })
    }

    pub fn update_question(
        &self, 
        question_id: i64, 
        qtype: &str, 
        text: &str, 
        difficulty: Option<&str>, 
        marks: i32,
        curriculum_code: Option<&str>,
        subject: Option<&str>,
        strand: Option<&str>,
        sub_strand: Option<&str>,
        content_standard: Option<&str>,
        indicator: Option<&str>,
        indicator_id: Option<i64>,
        options: Vec<String>,
        correct_answer: i32,
        image_path: Option<&str>
    ) -> DbResult<()> {
        self.transaction(|tx| {
            let mut stmt = tx.prepare("UPDATE questions SET type = ?, text = ?, difficulty = ?, marks = ?, curriculum_code = ?, subject = ?, strand = ?, sub_strand = ?, content_standard = ?, indicator = ?, image_path = ? WHERE id = ?")?;
            stmt.execute(params![qtype, text, difficulty, marks, curriculum_code, subject, strand, sub_strand, content_standard, indicator, image_path, question_id])?;

            // Delete old options
            tx.execute("DELETE FROM options WHERE question_id = ?", params![question_id])?;

            // Update question_indicators
            // First remove existing links (assuming we want to enforce the new single link)
            tx.execute("DELETE FROM question_indicators WHERE question_id = ?", params![question_id])?;
            
            if let Some(ind_id) = indicator_id {
                 let mut qi_stmt = tx.prepare("INSERT INTO question_indicators (question_id, indicator_id) VALUES (?, ?)")?;
                 qi_stmt.execute(params![question_id, ind_id])?;
            }
            
            // Insert new options
            let labels = ["A", "B", "C", "D"];
            let mut opt_stmt = tx.prepare("INSERT INTO options (question_id, label, text, is_correct) VALUES (?, ?, ?, ?)")?;
            
            for (i, opt_text) in options.iter().enumerate() {
                if i >= labels.len() { break; }
                let is_correct = if i as i32 == correct_answer { true } else { false };
                opt_stmt.execute(params![question_id, labels[i], opt_text, is_correct])?;
            }
            Ok(())
        })
    }

    pub fn delete_question(&self, question_id: i64) -> DbResult<()> {
        let conn = self.get_connection()?;
        let mut stmt = conn.prepare("DELETE FROM questions WHERE id = ?")?;
        stmt.execute(params![question_id])?;
        Ok(())
    }

    /// Auto-select a specified number of questions matching the given filters
    pub fn auto_select_questions(
        &self,
        count: i32,
        subject_id: Option<i64>,
        difficulty: Option<&str>,
        qtype: Option<&str>,
        strand_text: Option<&str>,
        sub_strand_text: Option<&str>,
        content_standard_text: Option<&str>,
    ) -> DbResult<Vec<Question>> {
        let conn = self.get_connection()?;

        let mut query = String::from("SELECT DISTINCT q.id, q.type, q.text, q.difficulty, q.marks, q.created_by, q.curriculum_code, q.subject, q.strand, q.sub_strand, q.content_standard, q.indicator, q.image_path FROM questions q");
        
        let mut join_clause = String::new();
        let mut where_clause = String::from(" WHERE 1=1");

        if subject_id.is_some() {
            join_clause.push_str(" JOIN question_indicators qi ON q.id = qi.question_id");
            join_clause.push_str(" JOIN indicators ind ON qi.indicator_id = ind.id");
            join_clause.push_str(" JOIN content_standards cs ON ind.content_standard_id = cs.id");
            join_clause.push_str(" JOIN sub_strands ss ON cs.sub_strand_id = ss.id");
            join_clause.push_str(" JOIN strands s ON ss.strand_id = s.id");
            
            if let Some(sid) = subject_id {
                where_clause.push_str(&format!(" AND s.subject_id = {}", sid));
            }
        }

        if let Some(diff) = difficulty {
            if !diff.is_empty() {
                where_clause.push_str(&format!(" AND q.difficulty = '{}'", diff));
            }
        }

        if let Some(qt) = qtype {
            if !qt.is_empty() {
                where_clause.push_str(&format!(" AND q.type = '{}'", qt));
            }
        }

        if let Some(strand) = strand_text {
            if !strand.is_empty() {
                where_clause.push_str(&format!(" AND q.strand LIKE '%{}%'", strand));
            }
        }

        if let Some(sub_strand) = sub_strand_text {
            if !sub_strand.is_empty() {
                where_clause.push_str(&format!(" AND q.sub_strand LIKE '%{}%'", sub_strand));
            }
        }

        if let Some(content_std) = content_standard_text {
            if !content_std.is_empty() {
                where_clause.push_str(&format!(" AND q.content_standard LIKE '%{}%'", content_std));
            }
        }

        query.push_str(&join_clause);
        query.push_str(&where_clause);
        query.push_str(" ORDER BY RANDOM() LIMIT ?");

        let mut stmt = conn.prepare(&query)?;
        let question_iter = stmt.query_map(params![count], |row| {
            Ok(Question {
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
        for question in question_iter {
            questions.push(question?);
        }

        Ok(questions)
    }
}
