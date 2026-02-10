import { invoke } from '@tauri-apps/api/core'

// Dashboard
export const getDashboardStats = async () => {
  return await invoke('get_dashboard_stats');
};

export const getRecentSessions = async (limit = 5) => {
  return await invoke('get_recent_sessions', { limit });
};

export const getTopPerformers = async (limit = 5) => {
  return await invoke('get_top_performers', { limit });
};

// Houses
export const getHouses = async () => {
  return await invoke('get_all_houses');
};

export const createHouse = async (house) => {
  return await invoke('create_house', { house });
};

export const updateHouse = async (id, house) => {
  return await invoke('update_house', { houseId: id, house });
};

export const deleteHouse = async (id) => {
  return await invoke('delete_house', { houseId: id });
};

// Contestants
export const getContestants = async () => {
  return await invoke('get_contestants');
};

export const createContestant = async (contestant) => {
  return await invoke('create_contestant', { contestant });
};

export const updateContestant = async (id, contestant) => {
  return await invoke('update_contestant', { contestantId: id, contestant });
};

export const deleteContestant = async (id) => {
  return await invoke('delete_contestant', { contestantId: id });
};

// Curriculum Management
export const searchCurriculum = async (params) => {
  return await invoke('search_curriculum', { params });
};

export const createCurriculum = async (curriculum) => {
  return await invoke('create_curriculum', { curriculum });
};

export const updateCurriculum = async (code, curriculum) => {
  return await invoke('update_curriculum', { code, curriculum });
};

export const deleteCurriculum = async (code) => {
  return await invoke('delete_curriculum', { code });
};

// Seed sample data (houses, Basic 8, English Language, curriculum, questions)
export const seedDatabase = async () => {
  return await invoke('seed_database');
};

// Legacy Curriculum (for QuestionPaperGenerator) – uses same seed
export const seedCurriculum = async () => {
  return await invoke('seed_database');
};

export const getCurriculumLevels = async () => {
  return await invoke('get_curriculum_levels');
};

export const getCurriculumSubjects = async (level) => {
  return await invoke('get_curriculum_subjects', { level });
};

export const getCurriculumStrands = async (level, subject) => {
  return await invoke('get_curriculum_strands', { level, subject });
};

export const getCurriculumSubStrands = async (level, subject, strands) => {
  return await invoke('get_curriculum_sub_strands', { level, subject, strands });
};

export const getCurriculumContentStandards = async (level, subject, subStrands) => {
  return await invoke('get_curriculum_content_standards', { level, subject, subStrands });
};

export const generateQuestionPaper = async (params) => {
  return await invoke('generate_question_paper', params);
};

// Users API
export const createUser = async (name, email, passwordHash, role) => {
  try {
    return await invoke('create_user', {
      name,
      email,
      passwordHash,
      role
    })
  } catch (error) {
    console.error('Error creating user:', error)
    throw error
  }
}

export const getUsers = async () => {
  try {
    return await invoke('get_users')
  } catch (error) {
    console.error('Error getting users:', error)
    throw error
  }
}

export const getUsersByRole = async (role) => {
  try {
    return await invoke('get_users_by_role', { role })
  } catch (error) {
    console.error('Error getting users by role:', error)
    throw error
  }
}

export const getUser = async (userId) => {
  try {
    return await invoke('get_user', { userId })
  } catch (error) {
    console.error('Error getting user:', error)
    throw error
  }
}

export const getUserByEmail = async (email) => {
  try {
    return await invoke('get_user_by_email', { email })
  } catch (error) {
    console.error('Error getting user by email:', error)
    throw error
  }
}

export const updateUser = async (userId, name, email, role) => {
  try {
    return await invoke('update_user', {
      userId,
      name,
      email,
      role
    })
  } catch (error) {
    console.error('Error updating user:', error)
    throw error
  }
}

export const updateUserPassword = async (userId, passwordHash) => {
  try {
    return await invoke('update_user_password', {
      userId,
      passwordHash
    })
  } catch (error) {
    console.error('Error updating user password:', error)
    throw error
  }
}

export const deleteUser = async (userId) => {
  try {
    return await invoke('delete_user', { userId })
  } catch (error) {
    console.error('Error deleting user:', error)
    throw error
  }
}

// Levels API
export const createLevel = async (name) => {
  try {
    return await invoke('create_level', { name })
  } catch (error) {
    console.error('Error creating level:', error)
    throw error
  }
}

export const getLevels = async () => {
  try {
    return await invoke('get_levels')
  } catch (error) {
    console.error('Error getting levels:', error)
    throw error
  }
}

export const getLevel = async (levelId) => {
  try {
    return await invoke('get_level', { levelId })
  } catch (error) {
    console.error('Error getting level:', error)
    throw error
  }
}

export const updateLevel = async (levelId, name) => {
  try {
    return await invoke('update_level', { levelId, name })
  } catch (error) {
    console.error('Error updating level:', error)
    throw error
  }
}

export const deleteLevel = async (levelId) => {
  try {
    return await invoke('delete_level', { levelId })
  } catch (error) {
    console.error('Error deleting level:', error)
    throw error
  }
}

// Subjects API
export const createSubject = async (levelId, name) => {
  try {
    return await invoke('create_subject', { levelId, name })
  } catch (error) {
    console.error('Error creating subject:', error)
    throw error
  }
}

export const getSubjects = async () => {
  try {
    return await invoke('get_subjects')
  } catch (error) {
    console.error('Error getting subjects:', error)
    throw error
  }
}

export const getSubjectsByLevel = async (levelId) => {
  try {
    return await invoke('get_subjects_by_level', { levelId })
  } catch (error) {
    console.error('Error getting subjects by level:', error)
    throw error
  }
}

export const getSubject = async (subjectId) => {
  try {
    return await invoke('get_subject', { subjectId })
  } catch (error) {
    console.error('Error getting subject:', error)
    throw error
  }
}

export const updateSubject = async (subjectId, levelId, name) => {
  try {
    return await invoke('update_subject', { subjectId, levelId, name })
  } catch (error) {
    console.error('Error updating subject:', error)
    throw error
  }
}

export const deleteSubject = async (subjectId) => {
  try {
    return await invoke('delete_subject', { subjectId })
  } catch (error) {
    console.error('Error deleting subject:', error)
    throw error
  }
}

// Strands API
export const createStrand = async (subjectId, code, name) => {
  try {
    return await invoke('create_strand', { subjectId, code, name })
  } catch (error) {
    console.error('Error creating strand:', error)
    throw error
  }
}

export const getStrands = async () => {
  try {
    return await invoke('get_strands')
  } catch (error) {
    console.error('Error getting strands:', error)
    throw error
  }
}

export const getStrandsBySubject = async (subjectId) => {
  try {
    return await invoke('get_strands_by_subject', { subjectId: parseInt(subjectId) })
  } catch (error) {
    console.error('Error getting strands by subject:', error)
    throw error
  }
}

export const getStrand = async (strandId) => {
  try {
    return await invoke('get_strand', { strandId })
  } catch (error) {
    console.error('Error getting strand:', error)
    throw error
  }
}

export const updateStrand = async (strandId, subjectId, code, name) => {
  try {
    return await invoke('update_strand', { strandId, subjectId, code, name })
  } catch (error) {
    console.error('Error updating strand:', error)
    throw error
  }
}

export const deleteStrand = async (strandId) => {
  try {
    return await invoke('delete_strand', { strandId })
  } catch (error) {
    console.error('Error deleting strand:', error)
    throw error
  }
}

// Sub-strands API
export const createSubStrand = async (strandId, code, name) => {
  try {
    return await invoke('create_sub_strand', { strandId, code, name })
  } catch (error) {
    console.error('Error creating sub-strand:', error)
    throw error
  }
}

export const getSubStrands = async () => {
  try {
    return await invoke('get_sub_strands')
  } catch (error) {
    console.error('Error getting sub-strands:', error)
    throw error
  }
}

export const getSubStrandsByStrand = async (strandId) => {
  try {
    return await invoke('get_sub_strands_by_strand', { strandId: parseInt(strandId) })
  } catch (error) {
    console.error('Error getting sub-strands by strand:', error)
    throw error
  }
}

export const getSubStrand = async (subStrandId) => {
  try {
    return await invoke('get_sub_strand', { subStrandId })
  } catch (error) {
    console.error('Error getting sub-strand:', error)
    throw error
  }
}

export const updateSubStrand = async (subStrandId, strandId, code, name) => {
  try {
    return await invoke('update_sub_strand', { subStrandId, strandId, code, name })
  } catch (error) {
    console.error('Error updating sub-strand:', error)
    throw error
  }
}

export const deleteSubStrand = async (subStrandId) => {
  try {
    return await invoke('delete_sub_strand', { subStrandId })
  } catch (error) {
    console.error('Error deleting sub-strand:', error)
    throw error
  }
}

// Content Standards API
export const createContentStandard = async (subStrandId, code, description) => {
  try {
    return await invoke('create_content_standard', { subStrandId, code, description })
  } catch (error) {
    console.error('Error creating content standard:', error)
    throw error
  }
}

export const getContentStandards = async () => {
  try {
    return await invoke('get_content_standards')
  } catch (error) {
    console.error('Error getting content standards:', error)
    throw error
  }
}

export const getContentStandardsBySubStrand = async (subStrandId) => {
  try {
    return await invoke('get_content_standards_by_sub_strand', { subStrandId: parseInt(subStrandId) })
  } catch (error) {
    console.error('Error getting content standards by sub-strand:', error)
    throw error
  }
}

export const getContentStandard = async (contentStandardId) => {
  try {
    return await invoke('get_content_standard', { contentStandardId })
  } catch (error) {
    console.error('Error getting content standard:', error)
    throw error
  }
}

export const updateContentStandard = async (contentStandardId, subStrandId, code, description) => {
  try {
    return await invoke('update_content_standard', { contentStandardId, subStrandId, code, description })
  } catch (error) {
    console.error('Error updating content standard:', error)
    throw error
  }
}

export const deleteContentStandard = async (contentStandardId) => {
  try {
    return await invoke('delete_content_standard', { contentStandardId })
  } catch (error) {
    console.error('Error deleting content standard:', error)
    throw error
  }
}

// Indicators API
export const createIndicator = async (contentStandardId, code, description) => {
  try {
    return await invoke('create_indicator', { contentStandardId, code, description })
  } catch (error) {
    console.error('Error creating indicator:', error)
    throw error
  }
}

export const getIndicators = async () => {
  try {
    return await invoke('get_indicators')
  } catch (error) {
    console.error('Error getting indicators:', error)
    throw error
  }
}

export const getIndicatorsByContentStandard = async (contentStandardId) => {
  try {
    return await invoke('get_indicators_by_content_standard', { contentStandardId })
  } catch (error) {
    console.error('Error getting indicators by content standard:', error)
    throw error
  }
}

export const getIndicator = async (indicatorId) => {
  try {
    return await invoke('get_indicator', { indicatorId })
  } catch (error) {
    console.error('Error getting indicator:', error)
    throw error
  }
}

export const updateIndicator = async (indicatorId, contentStandardId, code, description) => {
  try {
    return await invoke('update_indicator', { indicatorId, contentStandardId, code, description })
  } catch (error) {
    console.error('Error updating indicator:', error)
    throw error
  }
}

export const deleteIndicator = async (indicatorId) => {
  try {
    return await invoke('delete_indicator', { indicatorId })
  } catch (error) {
    console.error('Error deleting indicator:', error)
    throw error
  }
}

// Questions API
const getDifficultyString = (val) => {
  const v = val?.toString().toLowerCase();
  if (v === '1' || v === 'easy') return 'easy';
  if (v === '2' || v === 'medium') return 'medium';
  if (v === '3' || v === 'hard') return 'hard';
  return 'easy';
};

export const createQuestion = async (data) => {
  const payload = {
    qtype: data.type || data.qtype,
    text: data.text,
    difficulty: getDifficultyString(data.difficulty),
    marks: parseInt(data.marks || 1),
    createdBy: parseInt(data.createdBy || 1),
    curriculumCode: data.curriculum_code || data.curriculumCode,
    subject: data.subject,
    strand: data.strand,
    subStrand: data.sub_strand || data.subStrand,
    contentStandard: data.content_standard || data.contentStandard,
    indicator: data.indicator,
    indicatorId: parseInt(data.indicator_id || data.indicatorId || 0),
    options: data.options || [],
    correctAnswer: parseInt(data.correct_answer ?? data.correctAnswer ?? 0),
    imagePath: data.image_path || data.imagePath || null
  };

  try {
    return await invoke('create_question', payload)
  } catch (error) {
    // Handle missing user (FOREIGN KEY constraint failed)
    if (error && error.toString().includes('FOREIGN KEY constraint failed')) {
      console.warn('Caught foreign key error, checking for users...');
      try {
        const users = await getUsers();
        let userId;

        if (users.length === 0) {
          console.log('No users found, creating default admin...');
          userId = await createUser('Admin', 'admin@quizza.com', 'admin123', 'admin');
        } else {
          userId = users[0].id;
        }

        if (userId) {
          console.log('Retrying question creation with user ID:', userId);
          payload.created_by = userId;
          return await invoke('create_question', payload);
        }
      } catch (innerError) {
        console.error('Failed to recover from foreign key error:', innerError);
      }
    }
    console.error('Error creating question:', error)
    throw error
  }
}

export const createQuestionsBulk = async (questions) => {
  try {
    // Transform questions to match backend expectation
    const payload = questions.map(q => ({
      qtype: q.type || q.qtype,
      text: q.text,
      difficulty: getDifficultyString(q.difficulty),
      marks: parseInt(q.marks || 1),
      createdBy: parseInt(q.createdBy || 1),
      curriculumCode: q.curriculum_code || q.curriculumCode,
      subject: q.subject,
      strand: q.strand,
      subStrand: q.sub_strand || q.subStrand,
      contentStandard: q.content_standard || q.contentStandard,
      indicator: q.indicator,
      indicatorId: parseInt(q.indicator_id || q.indicatorId || 0),
      options: q.options || [],
      correctAnswer: parseInt(q.correct_answer ?? q.correctAnswer ?? 0),
      imagePath: q.image_path || q.imagePath || null
    }));

    return await invoke('create_questions_bulk', { questions: payload });
  } catch (error) {
    console.error('Error creating questions bulk:', error);
    throw error;
  }
}

export const getQuestions = async () => {
  try {
    return await invoke('get_questions')
  } catch (error) {
    console.error('Error getting questions:', error)
    throw error
  }
}

export const getQuestionsByType = async (qtype) => {
  try {
    return await invoke('get_questions_by_type', { qtype })
  } catch (error) {
    console.error('Error getting questions by type:', error)
    throw error
  }
}

export const getQuestionsByDifficulty = async (difficulty) => {
  try {
    return await invoke('get_questions_by_difficulty', { difficulty })
  } catch (error) {
    console.error('Error getting questions by difficulty:', error)
    throw error
  }
}

export const getQuestionsByUser = async (userId) => {
  try {
    return await invoke('get_questions_by_user', { userId })
  } catch (error) {
    console.error('Error getting questions by user:', error)
    throw error
  }
}

export const getQuestionsByIndicator = async (indicatorId, page = 1, limit = 10) => {
  try {
    return await invoke('get_questions_by_indicator', { indicatorId, page, limit })
  } catch (error) {
    console.error('Error getting questions by indicator:', error)
    throw error
  }
}

export const getQuestion = async (questionId) => {
  try {
    return await invoke('get_question', { questionId })
  } catch (error) {
    console.error('Error getting question:', error)
    throw error
  }
}

export const updateQuestion = async (questionId, data) => {
  try {
    const payload = {
      questionId,
      qtype: data.type || data.qtype,
      text: data.text,
      difficulty: getDifficultyString(data.difficulty),
      marks: parseInt(data.marks || 1),
      curriculumCode: data.curriculum_code || data.curriculumCode,
      subject: data.subject,
      strand: data.strand,
      subStrand: data.sub_strand || data.subStrand,
      contentStandard: data.content_standard || data.contentStandard,
      indicator: data.indicator,
      indicatorId: data.indicatorId || data.indicator_id,
      options: data.options || [],
      correctAnswer: parseInt(data.correct_answer ?? data.correctAnswer ?? 0),
      imagePath: data.image_path || data.imagePath || null
    };
    return await invoke('update_question', payload)
  } catch (error) {
    console.error('Error updating question:', error)
    throw error
  }
}

export const deleteQuestion = async (questionId) => {
  try {
    return await invoke('delete_question', { questionId })
  } catch (error) {
    console.error('Error deleting question:', error)
    throw error
  }
}

// Option Items API
export const createOptionItem = async (questionId, label, text, isCorrect) => {
  try {
    return await invoke('create_option_item', {
      questionId,
      label,
      text,
      isCorrect
    })
  } catch (error) {
    console.error('Error creating option item:', error)
    throw error
  }
}

export const getOptionItems = async () => {
  try {
    return await invoke('get_option_items')
  } catch (error) {
    console.error('Error getting option items:', error)
    throw error
  }
}

export const getOptionItemsByQuestion = async (questionId) => {
  try {
    return await invoke('get_option_items_by_question', { questionId })
  } catch (error) {
    console.error('Error getting option items by question:', error)
    throw error
  }
}

export const getOptionItem = async (optionItemId) => {
  try {
    return await invoke('get_option_item', { optionItemId })
  } catch (error) {
    console.error('Error getting option item:', error)
    throw error
  }
}

export const updateOptionItem = async (optionItemId, questionId, label, text, isCorrect) => {
  try {
    return await invoke('update_option_item', {
      optionItemId,
      questionId,
      label,
      text,
      isCorrect
    })
  } catch (error) {
    console.error('Error updating option item:', error)
    throw error
  }
}

export const deleteOptionItem = async (optionItemId) => {
  try {
    return await invoke('delete_option_item', { optionItemId })
  } catch (error) {
    console.error('Error deleting option item:', error)
    throw error
  }
}

// Question Indicators API
export const createQuestionIndicator = async (questionId, indicatorId) => {
  try {
    return await invoke('create_question_indicator', {
      questionId,
      indicatorId
    })
  } catch (error) {
    console.error('Error creating question indicator:', error)
    throw error
  }
}

export const getQuestionIndicators = async () => {
  try {
    return await invoke('get_question_indicators')
  } catch (error) {
    console.error('Error getting question indicators:', error)
    throw error
  }
}

export const getQuestionIndicatorsByQuestion = async (questionId) => {
  try {
    return await invoke('get_question_indicators_by_question', { questionId })
  } catch (error) {
    console.error('Error getting question indicators by question:', error)
    throw error
  }
}

// Exams API - Updated
export const createExam = async (data) => {
  try {
    return await invoke('create_exam', {
      title: data.title,
      subjectId: parseInt(data.subjectId || 0),
      duration: parseInt(data.duration || 60),
      createdBy: parseInt(data.createdBy || 1)
    })
  } catch (error) {
    console.error('Error creating exam:', error)
    throw error
  }
}

export const getExams = async () => {
  try {
    return await invoke('get_exams')
  } catch (error) {
    console.error('Error getting exams:', error)
    throw error
  }
}

export const getExamsBySubject = async (subjectId) => {
  try {
    return await invoke('get_exams_by_subject', { subjectId })
  } catch (error) {
    console.error('Error getting exams by subject:', error)
    throw error
  }
}

export const getExamsByUser = async (userId) => {
  try {
    return await invoke('get_exams_by_user', { userId })
  } catch (error) {
    console.error('Error getting exams by user:', error)
    throw error
  }
}

export const getExam = async (examId) => {
  try {
    return await invoke('get_exam', { examId })
  } catch (error) {
    console.error('Error getting exam:', error)
    throw error
  }
}

export const updateExam = async (examId, data) => {
  try {
    return await invoke('update_exam', {
      examId: parseInt(examId),
      title: data.title,
      subjectId: parseInt(data.subjectId || 0),
      duration: parseInt(data.duration || 60)
    })
  } catch (error) {
    console.error('Error updating exam:', error)
    throw error
  }
}

export const deleteExam = async (examId) => {
  try {
    return await invoke('delete_exam', { examId })
  } catch (error) {
    console.error('Error deleting exam:', error)
    throw error
  }
}


// Exam Builder API
export const createExamExtended = async (data) => {
  try {
    return await invoke('create_exam_extended', {
      title: data.title,
      subjectId: parseInt(data.subjectId || 0),
      duration: parseInt(data.duration || 60),
      totalMarks: data.totalMarks ? parseInt(data.totalMarks) : null,
      instructions: data.instructions || null,
      status: data.status || 'draft',
      createdBy: parseInt(data.createdBy || 1)
    })
  } catch (error) {
    console.error('Error creating exam:', error)
    throw error
  }
}

export const getExamWithQuestions = async (examId) => {
  try {
    return await invoke('get_exam_with_questions', { examId })
  } catch (error) {
    console.error('Error getting exam with questions:', error)
    throw error
  }
}

export const updateExamExtended = async (examId, data) => {
  try {
    return await invoke('update_exam_extended', {
      examId: parseInt(examId),
      title: data.title,
      subjectId: parseInt(data.subjectId || 0),
      duration: parseInt(data.duration || 60),
      totalMarks: data.totalMarks ? parseInt(data.totalMarks) : null,
      instructions: data.instructions || null
    })
  } catch (error) {
    console.error('Error updating exam:', error)
    throw error
  }
}

export const searchQuestionsForExam = async (filters = {}, page = 1, limit = 10) => {
  try {
    return await invoke('search_questions_for_exam', {
      subjectId: filters.subjectId ? parseInt(filters.subjectId) : null,
      strandIds: (filters.strandIds || []).map(id => parseInt(id)),
      subStrandIds: (filters.subStrandIds || []).map(id => parseInt(id)),
      difficulty: filters.difficulty || null,
      qtype: filters.qtype || null,
      strandText: filters.strandText || null,
      subStrandText: filters.subStrandText || null,
      contentStandardText: filters.contentStandardText || null,
      page: parseInt(page),
      limit: parseInt(limit)
    })
  } catch (error) {
    console.error('Error searching questions for exam:', error)
    throw error
  }
}

export const autoSelectQuestions = async (filters = {}, count = 10) => {
  try {
    return await invoke('auto_select_questions', {
      count: parseInt(count),
      subjectId: filters.subjectId ? parseInt(filters.subjectId) : null,
      difficulty: filters.difficulty || null,
      qtype: filters.qtype || null,
      strandText: filters.strandText || null,
      subStrandText: filters.subStrandText || null,
      contentStandardText: filters.contentStandardText || null
    })
  } catch (error) {
    console.error('Error auto-selecting questions:', error)
    throw error
  }
}

export const reorderExamQuestions = async (examId, orders) => {
  try {
    return await invoke('reorder_exam_questions', { examId: parseInt(examId), orders })
  } catch (error) {
    console.error('Error reordering exam questions:', error)
    throw error
  }
}

export const addQuestionsToExam = async (examId, questionIds) => {
  try {
    return await invoke('add_questions_to_exam', { examId, questionIds })
  } catch (error) {
    console.error('Error adding questions to exam:', error)
    throw error
  }
}

export const removeQuestionFromExam = async (examId, questionId) => {
  try {
    return await invoke('remove_question_from_exam', { examId, questionId })
  } catch (error) {
    console.error('Error removing question from exam:', error)
    throw error
  }
}

export const duplicateExam = async (examId) => {
  try {
    return await invoke('duplicate_exam', { examId })
  } catch (error) {
    console.error('Error duplicating exam:', error)
    throw error
  }
}

export const updateExamStatus = async (examId, status) => {
  try {
    return await invoke('update_exam_status', { examId, status })
  } catch (error) {
    console.error('Error updating exam status:', error)
    throw error
  }
}

// Exam Questions API
export const createExamQuestion = async (examId, questionId, position) => {
  try {
    return await invoke('create_exam_question', {
      examId,
      questionId,
      position
    })
  } catch (error) {
    console.error('Error creating exam question:', error)
    throw error
  }
}

export const getExamQuestions = async () => {
  try {
    return await invoke('get_exam_questions')
  } catch (error) {
    console.error('Error getting exam questions:', error)
    throw error
  }
}

export const getExamQuestionsByExam = async (examId) => {
  try {
    return await invoke('get_exam_questions_by_exam', { examId })
  } catch (error) {
    console.error('Error getting exam questions by exam:', error)
    throw error
  }
}

export const getExamQuestionsByQuestion = async (questionId) => {
  try {
    return await invoke('get_exam_questions_by_question', { questionId })
  } catch (error) {
    console.error('Error getting exam questions by question:', error)
    throw error
  }
}

export const updateExamQuestionPosition = async (examId, questionId, position) => {
  try {
    return await invoke('update_exam_question_position', {
      examId,
      questionId,
      position
    })
  } catch (error) {
    console.error('Error updating exam question position:', error)
    throw error
  }
}

export const deleteExamQuestion = async (examId, questionId) => {
  try {
    return await invoke('delete_exam_question', { examId, questionId })
  } catch (error) {
    console.error('Error deleting exam question:', error)
    throw error
  }
}

export const deleteExamQuestionsByExam = async (examId) => {
  try {
    return await invoke('delete_exam_questions_by_exam', { examId })
  } catch (error) {
    console.error('Error deleting exam questions by exam:', error)
    throw error
  }
}

export const deleteExamQuestionsByQuestion = async (questionId) => {
  try {
    return await invoke('delete_exam_questions_by_question', { questionId })
  } catch (error) {
    console.error('Error deleting exam questions by question:', error)
    throw error
  }
}

// Study Notes API
export const createStudyNote = async (data) => {
  try {
    return await invoke('create_study_note', { data });
  } catch (error) {
    console.error('Error creating study note:', error);
    throw error;
  }
};

export const getStudyNote = async (id) => {
  try {
    return await invoke('get_study_note', { id: parseInt(id) });
  } catch (error) {
    console.error('Error getting study note:', error);
    throw error;
  }
};

export const getAllStudyNotes = async () => {
  try {
    return await invoke('get_all_study_notes');
  } catch (error) {
    console.error('Error getting all study notes:', error);
    throw error;
  }
};

export const updateStudyNote = async (id, data) => {
  try {
    return await invoke('update_study_note', { id: parseInt(id), data });
  } catch (error) {
    console.error('Error updating study note:', error);
    throw error;
  }
};

export const deleteStudyNote = async (id) => {
  try {
    return await invoke('delete_study_note', { id: parseInt(id) });
  } catch (error) {
    console.error('Error deleting study note:', error);
    throw error;
  }
};

export const createSlide = async (data) => {
  try {
    return await invoke('create_slide', { data });
  } catch (error) {
    console.error('Error creating slide:', error);
    throw error;
  }
};

export const getSlidesByNote = async (noteId) => {
  try {
    return await invoke('get_slides_by_note', { noteId: parseInt(noteId) });
  } catch (error) {
    console.error('Error getting slides by note:', error);
    throw error;
  }
};

export const updateSlide = async (id, data) => {
  try {
    return await invoke('update_slide', { id: parseInt(id), data });
  } catch (error) {
    console.error('Error updating slide:', error);
    throw error;
  }
};

export const deleteSlide = async (id) => {
  try {
    return await invoke('delete_slide', { id: parseInt(id) });
  } catch (error) {
    console.error('Error deleting slide:', error);
    throw error;
  }
};
