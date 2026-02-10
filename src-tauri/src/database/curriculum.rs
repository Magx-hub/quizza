use rusqlite::params;
use crate::database::{Database, DbResult};
use crate::models::curriculum::{CurriculumView, SearchCurriculumParams, CreateCurriculumParams};

impl Database {
    pub fn search_curriculum(&self, params: SearchCurriculumParams) -> DbResult<(Vec<CurriculumView>, i64)> {
        let conn = self.get_connection()?;
        
        let page = params.page.unwrap_or(1);
        let page_size = params.page_size.unwrap_or(10);
        let offset = (page - 1) * page_size;
        
        let mut query = String::from(
            "SELECT 
                i.id,
                i.code as curriculum_code,
                l.name as level,
                s.name as subject,
                st.name as strand,
                ss.name as sub_strand,
                cs.description as content_standard,
                i.description as indicator
            FROM indicators i
            JOIN content_standards cs ON i.content_standard_id = cs.id
            JOIN sub_strands ss ON cs.sub_strand_id = ss.id
            JOIN strands st ON ss.strand_id = st.id
            JOIN subjects s ON st.subject_id = s.id
            JOIN levels l ON s.level_id = l.id
            WHERE 1=1"
        );
        
        let mut count_query = String::from(
            "SELECT COUNT(*)
            FROM indicators i
            JOIN content_standards cs ON i.content_standard_id = cs.id
            JOIN sub_strands ss ON cs.sub_strand_id = ss.id
            JOIN strands st ON ss.strand_id = st.id
            JOIN subjects s ON st.subject_id = s.id
            JOIN levels l ON s.level_id = l.id
            WHERE 1=1"
        );
        
        let mut sql_params: Vec<Box<dyn rusqlite::ToSql>> = Vec::new();
        
        if let Some(code) = &params.curriculum_code {
            if !code.is_empty() {
                query.push_str(" AND i.code LIKE ?");
                count_query.push_str(" AND i.code LIKE ?");
                sql_params.push(Box::new(format!("%{}%", code)));
            }
        }
        
        if let Some(level) = &params.level {
            if !level.is_empty() {
                query.push_str(" AND l.name LIKE ?");
                count_query.push_str(" AND l.name LIKE ?");
                sql_params.push(Box::new(format!("%{}%", level)));
            }
        }
        
        if let Some(subject) = &params.subject {
            if !subject.is_empty() {
                query.push_str(" AND s.name LIKE ?");
                count_query.push_str(" AND s.name LIKE ?");
                sql_params.push(Box::new(format!("%{}%", subject)));
            }
        }
        
        // Count
        let count: i64 = conn.query_row(&count_query, rusqlite::params_from_iter(sql_params.iter()), |row| row.get(0))?;
            
        // Limit/Offset
        query.push_str(" ORDER BY i.code ASC LIMIT ? OFFSET ?");
        sql_params.push(Box::new(page_size));
        sql_params.push(Box::new(offset));
        
        let mut stmt = conn.prepare(&query)?;
        let rows = stmt.query_map(rusqlite::params_from_iter(sql_params.iter()), |row| {
            Ok(CurriculumView {
                id: row.get(0)?,
                curriculum_code: row.get(1)?,
                level: row.get(2)?,
                subject: row.get(3)?,
                strand: row.get(4)?,
                sub_strand: row.get(5)?,
                content_standard: row.get(6)?,
                indicator: row.get(7)?,
            })
        })?;
        
        let mut result = Vec::new();
        for row in rows {
            result.push(row?);
        }
        
        Ok((result, count))
    }

    pub fn create_curriculum(&self, curriculum: CreateCurriculumParams) -> DbResult<i64> {
        let mut conn = self.get_connection()?;
        let tx = conn.transaction()?;
        
        // 1. Level
        let level_id: i64 = match tx.query_row("SELECT id FROM levels WHERE name = ?", [&curriculum.level], |row| row.get(0)) {
            Ok(id) => id,
            Err(_) => {
                tx.execute("INSERT INTO levels (name) VALUES (?)", [&curriculum.level])?;
                tx.last_insert_rowid()
            }
        };
        
        // 2. Subject
        let subject_id: i64 = match tx.query_row("SELECT id FROM subjects WHERE level_id = ? AND name = ?", params![level_id, &curriculum.subject], |row| row.get(0)) {
            Ok(id) => id,
            Err(_) => {
                tx.execute("INSERT INTO subjects (level_id, name) VALUES (?, ?)", params![level_id, &curriculum.subject])?;
                tx.last_insert_rowid()
            }
        };
        
        // 3. Strand
        let strand_code = &curriculum.strand; 
        let strand_id: i64 = match tx.query_row("SELECT id FROM strands WHERE subject_id = ? AND name = ?", params![subject_id, &curriculum.strand], |row| row.get(0)) {
            Ok(id) => id,
            Err(_) => {
                tx.execute("INSERT INTO strands (subject_id, code, name) VALUES (?, ?, ?)", params![subject_id, strand_code, &curriculum.strand])?;
                tx.last_insert_rowid()
            }
        };
        
        // 4. Sub-Strand
        let sub_strand_code = &curriculum.sub_strand;
        let sub_strand_id: i64 = match tx.query_row("SELECT id FROM sub_strands WHERE strand_id = ? AND name = ?", params![strand_id, &curriculum.sub_strand], |row| row.get(0)) {
            Ok(id) => id,
            Err(_) => {
                tx.execute("INSERT INTO sub_strands (strand_id, code, name) VALUES (?, ?, ?)", params![strand_id, sub_strand_code, &curriculum.sub_strand])?;
                tx.last_insert_rowid()
            }
        };
        
        // 5. Content Standard
        let cs_code = if curriculum.content_standard.len() > 20 { &curriculum.content_standard[0..20] } else { &curriculum.content_standard };
        let content_standard_id: i64 = match tx.query_row("SELECT id FROM content_standards WHERE sub_strand_id = ? AND description = ?", params![sub_strand_id, &curriculum.content_standard], |row| row.get(0)) {
            Ok(id) => id,
            Err(_) => {
                tx.execute("INSERT INTO content_standards (sub_strand_id, code, description) VALUES (?, ?, ?)", params![sub_strand_id, cs_code, &curriculum.content_standard])?;
                tx.last_insert_rowid()
            }
        };
        
        // 6. Indicator
        tx.execute(
            "INSERT INTO indicators (content_standard_id, code, description) VALUES (?, ?, ?)",
            params![content_standard_id, &curriculum.curriculum_code, &curriculum.indicator]
        )?;
        
        let indicator_id = tx.last_insert_rowid();
        tx.commit()?;
        
        Ok(indicator_id)
    }

    pub fn update_curriculum(&self, code: &str, curriculum: CreateCurriculumParams) -> DbResult<()> {
        let mut conn = self.get_connection()?;
        let tx = conn.transaction()?;
        
        // Resolve parent hierarchy (same as create)
        let level_id: i64 = match tx.query_row("SELECT id FROM levels WHERE name = ?", [&curriculum.level], |row| row.get(0)) {
            Ok(id) => id,
            Err(_) => {
                tx.execute("INSERT INTO levels (name) VALUES (?)", [&curriculum.level])?;
                tx.last_insert_rowid()
            }
        };
        
        let subject_id: i64 = match tx.query_row("SELECT id FROM subjects WHERE level_id = ? AND name = ?", params![level_id, &curriculum.subject], |row| row.get(0)) {
            Ok(id) => id,
            Err(_) => {
                tx.execute("INSERT INTO subjects (level_id, name) VALUES (?, ?)", params![level_id, &curriculum.subject])?;
                tx.last_insert_rowid()
            }
        };
        
        let strand_code = &curriculum.strand;
        let strand_id: i64 = match tx.query_row("SELECT id FROM strands WHERE subject_id = ? AND name = ?", params![subject_id, &curriculum.strand], |row| row.get(0)) {
            Ok(id) => id,
            Err(_) => {
                tx.execute("INSERT INTO strands (subject_id, code, name) VALUES (?, ?, ?)", params![subject_id, strand_code, &curriculum.strand])?;
                tx.last_insert_rowid()
            }
        };
        
        let sub_strand_code = &curriculum.sub_strand;
        let sub_strand_id: i64 = match tx.query_row("SELECT id FROM sub_strands WHERE strand_id = ? AND name = ?", params![strand_id, &curriculum.sub_strand], |row| row.get(0)) {
            Ok(id) => id,
            Err(_) => {
                tx.execute("INSERT INTO sub_strands (strand_id, code, name) VALUES (?, ?, ?)", params![strand_id, sub_strand_code, &curriculum.sub_strand])?;
                tx.last_insert_rowid()
            }
        };
        
        let cs_code = if curriculum.content_standard.len() > 20 { &curriculum.content_standard[0..20] } else { &curriculum.content_standard };
        let content_standard_id: i64 = match tx.query_row("SELECT id FROM content_standards WHERE sub_strand_id = ? AND description = ?", params![sub_strand_id, &curriculum.content_standard], |row| row.get(0)) {
            Ok(id) => id,
            Err(_) => {
                tx.execute("INSERT INTO content_standards (sub_strand_id, code, description) VALUES (?, ?, ?)", params![sub_strand_id, cs_code, &curriculum.content_standard])?;
                tx.last_insert_rowid()
            }
        };
        
        tx.execute(
            "UPDATE indicators SET content_standard_id = ?, code = ?, description = ? WHERE code = ?",
            params![content_standard_id, &curriculum.curriculum_code, &curriculum.indicator, code]
        )?;
        
        tx.commit()?;
        Ok(())
    }

    pub fn delete_curriculum(&self, code: &str) -> DbResult<()> {
        let conn = self.get_connection()?;
        conn.execute("DELETE FROM indicators WHERE code = ?", params![code])?;
        Ok(())
    }
}
