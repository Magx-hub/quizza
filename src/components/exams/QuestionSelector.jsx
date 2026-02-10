import React, { useState, useEffect } from 'react';
import { Filter, Search, Sparkles, X, ChevronDown, ChevronUp, Image as ImageIcon } from 'lucide-react';
import {
    searchQuestionsForExam,
    autoSelectQuestions,
    getStrandsBySubject,
    getSubStrandsByStrand,
    getContentStandardsBySubStrand
} from '../../api';

const QuestionSelector = ({ selectedQuestions, onQuestionsChange, subjectId }) => {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalQuestions, setTotalQuestions] = useState(0);
    const [filters, setFilters] = useState({
        difficulty: '',
        qtype: '',
        strandText: '',
        subStrandText: '',
        contentStandardText: ''
    });
    const [strands, setStrands] = useState([]);
    const [subStrands, setSubStrands] = useState([]);
    const [contentStandards, setContentStandards] = useState([]);
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
    const [autoSelectCount, setAutoSelectCount] = useState(10);
    const [isAutoSelecting, setIsAutoSelecting] = useState(false);
    const PAGE_SIZE = 10;

    useEffect(() => {
        fetchQuestions();
    }, [currentPage, filters, subjectId]);

    useEffect(() => {
        if (subjectId) {
            fetchStrands();
        }
    }, [subjectId]);

    const fetchStrands = async () => {
        try {
            const data = await getStrandsBySubject(subjectId);
            setStrands(data || []);
        } catch (error) {
            console.error('Failed to fetch strands:', error);
        }
    };

    const fetchSubStrands = async (strandId) => {
        try {
            const data = await getSubStrandsByStrand(strandId);
            setSubStrands(data || []);
        } catch (error) {
            console.error('Failed to fetch sub-strands:', error);
        }
    };

    const fetchContentStandards = async (subStrandId) => {
        try {
            const data = await getContentStandardsBySubStrand(subStrandId);
            setContentStandards(data || []);
        } catch (error) {
            console.error('Failed to fetch content standards:', error);
        }
    };

    const fetchQuestions = async () => {
        setLoading(true);
        try {
            const searchFilters = {
                ...filters,
                subjectId // Ensure subjectId is passed
            };
            const result = await searchQuestionsForExam(searchFilters, currentPage, PAGE_SIZE);
            if (result && result.questions) {
                setQuestions(result.questions);
                setTotalQuestions(result.total);
            }
        } catch (error) {
            console.error('Failed to fetch questions:', error);
        } finally {
            setLoading(false);
        }
    };

    const isSelected = (questionId) => {
        return selectedQuestions.some(q => q.id === questionId);
    };

    const handleToggleQuestion = (question) => {
        if (isSelected(question.id)) {
            onQuestionsChange(selectedQuestions.filter(q => q.id !== question.id));
        } else {
            onQuestionsChange([...selectedQuestions, question]);
        }
    };

    const handleFilterChange = (field, value) => {
        const newFilters = { ...filters, [field]: value };

        // Clear dependent filters
        if (field === 'strandText') {
            newFilters.subStrandText = '';
            newFilters.contentStandardText = '';
            setSubStrands([]);
            setContentStandards([]);
            const strand = strands.find(s => s.name === value);
            if (strand) fetchSubStrands(strand.id);
        } else if (field === 'subStrandText') {
            newFilters.contentStandardText = '';
            setContentStandards([]);
            const subStrand = subStrands.find(s => s.name === value);
            if (subStrand) fetchContentStandards(subStrand.id);
        }

        setFilters(newFilters);
        setCurrentPage(1);
    };

    const handleAutoSelect = async () => {
        setIsAutoSelecting(true);
        try {
            const result = await autoSelectQuestions(filters, autoSelectCount);
            if (result && result.length > 0) {
                // Merge with already selected questions, avoiding duplicates
                const currentIds = new Set(selectedQuestions.map(q => q.id));
                const newQuestions = result.filter(q => !currentIds.has(q.id));
                onQuestionsChange([...selectedQuestions, ...newQuestions]);
                alert(`Auto-selected ${newQuestions.length} new questions.`);
            } else {
                alert('No additional questions found matching the criteria.');
            }
        } catch (error) {
            console.error('Auto-select failed:', error);
            alert('Auto-select failed: ' + error.message);
        } finally {
            setIsAutoSelecting(false);
        }
    };

    const handleClearAll = () => {
        onQuestionsChange([]);
    };

    return (
        <div className="space-y-4">
            {/* Filters */}
            <div className="space-y-4">
                {/* Filters */}
                <div className="bg-slate-800 rounded-lg border border-slate-700 p-4">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Filter size={18} className="text-slate-400" />
                            <h3 className="font-semibold text-slate-200">Filters</h3>
                        </div>

                        <div className="flex bg-slate-900 rounded p-1 border border-slate-700">
                            <button
                                onClick={() => handleFilterChange('qtype', '')}
                                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${filters.qtype === ''
                                    ? 'bg-indigo-600 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                                    }`}
                            >
                                All Types
                            </button>
                            <button
                                onClick={() => handleFilterChange('qtype', 'mcq')}
                                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${filters.qtype === 'mcq'
                                    ? 'bg-indigo-600 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                                    }`}
                            >
                                MCQs
                            </button>
                            <button
                                onClick={() => handleFilterChange('qtype', 'essay')}
                                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${filters.qtype === 'essay'
                                    ? 'bg-indigo-600 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                                    }`}
                            >
                                Essays
                            </button>
                        </div>

                        <button
                            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                            className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
                        >
                            {showAdvancedFilters ? 'Hide Advanced' : 'Show Advanced'}
                            {showAdvancedFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1">
                                Difficulty
                            </label>
                            <select
                                value={filters.difficulty}
                                onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                                className="w-full px-3 py-1.5 bg-slate-900 border border-slate-600 rounded text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            >
                                <option value="">All Levels</option>
                                <option value="easy">Easy</option>
                                <option value="medium">Medium</option>
                                <option value="hard">Hard</option>
                            </select>
                        </div>

                        {showAdvancedFilters && (
                            <>
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1">
                                        Strand
                                    </label>
                                    <select
                                        value={filters.strandText}
                                        onChange={(e) => handleFilterChange('strandText', e.target.value)}
                                        className="w-full px-3 py-1.5 bg-slate-900 border border-slate-600 rounded text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                    >
                                        <option value="">Any Strand</option>
                                        {strands.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1">
                                        Sub-Strand
                                    </label>
                                    <select
                                        value={filters.subStrandText}
                                        onChange={(e) => handleFilterChange('subStrandText', e.target.value)}
                                        className="w-full px-3 py-1.5 bg-slate-900 border border-slate-600 rounded text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                        disabled={!filters.strandText}
                                    >
                                        <option value="">Any Sub-Strand</option>
                                        {subStrands.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1">
                                        Content Standard
                                    </label>
                                    <select
                                        value={filters.contentStandardText}
                                        onChange={(e) => handleFilterChange('contentStandardText', e.target.value)}
                                        className="w-full px-3 py-1.5 bg-slate-900 border border-slate-600 rounded text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                        disabled={!filters.subStrandText}
                                    >
                                        <option value="">Any Standard</option>
                                        {contentStandards.map(s => {
                                            const text = s.description || s.statement || '';
                                            return (
                                                <option key={s.id} value={text}>
                                                    {text.substring(0, 50)}{text.length > 50 ? '...' : ''}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Auto-Select Tool */}
                <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-lg p-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-500/20 rounded-lg">
                                <Sparkles size={18} className="text-indigo-400" />
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-slate-200">Auto-Select Questions</h4>
                                <p className="text-xs text-slate-400">Randomly select questions matching your current filters</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                value={autoSelectCount}
                                onChange={(e) => setAutoSelectCount(e.target.value)}
                                className="w-16 px-2 py-1 bg-slate-900 border border-slate-600 rounded text-sm text-slate-200"
                                min="1"
                                max="100"
                            />
                            <button
                                onClick={handleAutoSelect}
                                disabled={isAutoSelecting}
                                className="px-4 py-1.5 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                            >
                                {isAutoSelecting ? 'Selecting...' : 'Select Questions'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Selected Questions Summary */}
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-200">
                                {selectedQuestions.length} question{selectedQuestions.length !== 1 ? 's' : ''} selected
                            </p>
                            <p className="text-xs text-slate-400 mt-1">
                                Current total marks: <span className="text-indigo-400 font-bold">{selectedQuestions.reduce((sum, q) => sum + (q.marks || 0), 0)}</span>
                            </p>
                        </div>
                        {selectedQuestions.length > 0 && (
                            <button
                                onClick={handleClearAll}
                                className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
                            >
                                <X size={14} />
                                Clear All
                            </button>
                        )}
                    </div>
                </div>

                {/* Questions Table */}
                <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
                    {loading ? (
                        <div className="text-center py-12 text-slate-400">Loading questions...</div>
                    ) : questions.length === 0 ? (
                        <div className="text-center py-12 text-slate-400">
                            <Search size={48} className="mx-auto mb-3 opacity-20" />
                            <p>No questions found</p>
                            <p className="text-sm mt-2 opacity-60">Try adjusting your filters</p>
                        </div>
                    ) : (
                        <>
                            <table className="w-full text-left text-sm text-slate-400">
                                <thead className="bg-slate-900 text-slate-200 uppercase font-medium">
                                    <tr>
                                        <th className="px-4 py-3 w-12">
                                            <input
                                                type="checkbox"
                                                className="rounded bg-slate-700 border-slate-600"
                                                disabled
                                            />
                                        </th>
                                        <th className="px-4 py-3">Type</th>
                                        <th className="px-4 py-3">Question</th>
                                        <th className="px-4 py-3">Difficulty</th>
                                        <th className="px-4 py-3">Marks</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700">
                                    {questions.map((question) => (
                                        <tr
                                            key={question.id}
                                            className={`hover:bg-slate-700/50 transition-colors cursor-pointer ${isSelected(question.id) ? 'bg-indigo-500/10' : ''
                                                }`}
                                            onClick={() => handleToggleQuestion(question)}
                                        >
                                            <td className="px-4 py-3">
                                                <input
                                                    type="checkbox"
                                                    checked={isSelected(question.id)}
                                                    onChange={() => handleToggleQuestion(question)}
                                                    className="rounded bg-slate-700 border-slate-600"
                                                    onClick={(e) => e.stopPropagation()}
                                                />
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="bg-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                                                    {question.qtype}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 max-w-md truncate" title={question.text}>
                                                <div className="flex items-center gap-2">
                                                    {question.image_path && (
                                                        <ImageIcon size={14} className="text-indigo-400 flex-shrink-0" />
                                                    )}
                                                    <span className="truncate">{question.text}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className={`text-xs px-2 py-0.5 rounded font-medium ${question.difficulty === 'easy' ? 'bg-green-500/10 text-green-400' :
                                                    question.difficulty === 'medium' ? 'bg-yellow-500/10 text-yellow-400' :
                                                        'bg-red-500/10 text-red-400'
                                                    }`}>
                                                    {question.difficulty}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 font-mono text-slate-300">
                                                {question.marks}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {/* Pagination */}
                            {totalQuestions > PAGE_SIZE && (
                                <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-t border-slate-700">
                                    <span className="text-sm text-slate-400">
                                        Showing {((currentPage - 1) * PAGE_SIZE) + 1} to {Math.min(currentPage * PAGE_SIZE, totalQuestions)} of {totalQuestions}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                            disabled={currentPage === 1}
                                            className="px-3 py-1 text-sm bg-slate-700 text-slate-300 rounded hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Previous
                                        </button>
                                        <button
                                            onClick={() => setCurrentPage(p => p + 1)}
                                            disabled={currentPage * PAGE_SIZE >= totalQuestions}
                                            className="px-3 py-1 text-sm bg-slate-700 text-slate-300 rounded hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default QuestionSelector;
