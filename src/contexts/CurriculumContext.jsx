import React, { createContext, useState, useContext, useCallback } from 'react';
import { 
  getCurriculumLevels, 
  getCurriculumSubjects, 
  getCurriculumStrands, 
  getCurriculumSubStrands, 
  getCurriculumContentStandards 
} from '../api';

const CurriculumContext = createContext();

export const CurriculumProvider = ({ children }) => {
  const [levels, setLevels] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [strands, setStrands] = useState([]);
  const [subStrands, setSubStrands] = useState([]);
  const [contentStandards, setContentStandards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadLevels = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getCurriculumLevels();
      setLevels(data);
      setError(null);
    } catch (err) {
      console.error('Failed to load levels:', err);
      setError('Failed to load levels');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadSubjects = useCallback(async (level) => {
    if (!level) return;
    setLoading(true);
    try {
      const data = await getCurriculumSubjects(level);
      setSubjects(data);
      setError(null);
    } catch (err) {
      console.error('Failed to load subjects:', err);
      setError('Failed to load subjects');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadStrands = useCallback(async (level, subject) => {
    if (!level || !subject) return;
    setLoading(true);
    try {
      const data = await getCurriculumStrands(level, subject);
      setStrands(data);
      setError(null);
    } catch (err) {
      console.error('Failed to load strands:', err);
      setError('Failed to load strands');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadSubStrands = useCallback(async (level, subject, selectedStrands) => {
    if (!level || !subject || !selectedStrands || selectedStrands.length === 0) return;
    setLoading(true);
    try {
      const data = await getCurriculumSubStrands(level, subject, selectedStrands);
      setSubStrands(data);
      setError(null);
    } catch (err) {
      console.error('Failed to load sub-strands:', err);
      setError('Failed to load sub-strands');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadContentStandards = useCallback(async (level, subject, selectedSubStrands) => {
    if (!level || !subject || !selectedSubStrands || selectedSubStrands.length === 0) return;
    setLoading(true);
    try {
      const data = await getCurriculumContentStandards(level, subject, selectedSubStrands);
      setContentStandards(data);
      setError(null);
    } catch (err) {
      console.error('Failed to load content standards:', err);
      setError('Failed to load content standards');
    } finally {
      setLoading(false);
    }
  }, []);

  const clearSelections = useCallback(() => {
    setSubjects([]);
    setStrands([]);
    setSubStrands([]);
    setContentStandards([]);
  }, []);

  const value = {
    levels,
    subjects,
    strands,
    subStrands,
    contentStandards,
    loading,
    error,
    loadLevels,
    loadSubjects,
    loadStrands,
    loadSubStrands,
    loadContentStandards,
    clearSelections
  };

  return (
    <CurriculumContext.Provider value={value}>
      {children}
    </CurriculumContext.Provider>
  );
};

export const useCurriculum = () => {
  const context = useContext(CurriculumContext);
  if (!context) {
    throw new Error('useCurriculum must be used within a CurriculumProvider');
  }
  return context;
};
