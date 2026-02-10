/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} name
 * @property {string} email
 * @property {string} password_hash
 * @property {string} role - 'admin', 'teacher', or 'student'
 * @property {string} created_at - ISO 8601 date string
 */

/**
 * @typedef {Object} Level
 * @property {number} id
 * @property {string} name
 */

/**
 * @typedef {Object} Subject
 * @property {number} id
 * @property {number} level_id
 * @property {string} name
 */

/**
 * @typedef {Object} Strand
 * @property {number} id
 * @property {number} subject_id
 * @property {string} code
 * @property {string} name
 */

/**
 * @typedef {Object} SubStrand
 * @property {number} id
 * @property {number} strand_id
 * @property {string} code
 * @property {string} name
 */

/**
 * @typedef {Object} ContentStandard
 * @property {number} id
 * @property {number} sub_strand_id
 * @property {string} code
 * @property {string} description
 */

/**
 * @typedef {Object} Indicator
 * @property {number} id
 * @property {number} content_standard_id
 * @property {string} code
 * @property {string} description
 */

/**
 * @typedef {"mcq" | "essay"} QuestionType
 * 
 * @typedef {Object} Question
 * @property {number} id
 * @property {QuestionType} qtype
 * @property {string} text
 * @property {string} difficulty - 'easy', 'medium', or 'hard'
 * @property {number} marks
 * @property {number} created_by
 */

/**
 * @typedef {Object} OptionItem
 * @property {number} id
 * @property {number} question_id
 * @property {string} label - 'A', 'B', 'C', or 'D'
 * @property {string} text
 * @property {boolean} is_correct
 */

/**
 * @typedef {Object} QuestionIndicator
 * @property {number} question_id
 * @property {number} indicator_id
 */

/**
 * @typedef {Object} Exam
 * @property {number} id
 * @property {string} title
 * @property {number} subject_id
 * @property {number} duration - in minutes
 * @property {number} created_by
 * @property {string} created_at - ISO 8601 date string
 */

/**
 * @typedef {Object} ExamQuestion
 * @property {number} exam_id
 * @property {number} question_id
 * @property {number} position
 */

export {};
