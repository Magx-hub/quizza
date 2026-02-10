import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import {
    Plus, Upload, Download, FileText,
    HelpCircle, AlertCircle
} from 'lucide-react';
import {
    getQuestionsByIndicator, createQuestion, updateQuestion,
    deleteQuestion, createQuestionsBulk, getQuestion
} from '../../api';
import QuestionList from './QuestionList';
import QuestionForm from '../QuestionForm';

const IndicatorView = ({ indicator, parents = [] }) => {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalQuestions, setTotalQuestions] = useState(0);
    const PAGE_SIZE = 10;

    // Derive hierarchy info from parents
    const getParentItem = (type) => parents.find(p => p.type === type)?.item;

    const subject = getParentItem('subject');
    const strand = getParentItem('strand');
    const subStrand = getParentItem('sub_strand');
    const contentStandard = getParentItem('content_standard');

    useEffect(() => {
        if (indicator) {
            fetchQuestions();
        }
    }, [indicator, currentPage]);

    const fetchQuestions = async () => {
        setLoading(true);
        try {
            const result = await getQuestionsByIndicator(indicator.id, currentPage, PAGE_SIZE);
            if (result && result.questions) {
                setQuestions(result.questions);
                setTotalQuestions(result.total);
            } else {
                // Fallback for backward compatibility if backend not updated yet
                setQuestions(Array.isArray(result) ? result : []);
                setTotalQuestions(Array.isArray(result) ? result.length : 0);
            }
        } catch (error) {
            console.error('Failed to fetch questions:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleQuestionSubmit = async (formData) => {
        try {
            const payload = {
                ...formData,
                indicator_id: indicator.id
            };

            if (editingQuestion) {
                await updateQuestion(editingQuestion.id, payload);
                setEditingQuestion(null);
            } else {
                await createQuestion(payload);
            }
            setIsQuestionModalOpen(false);
            fetchQuestions();
        } catch (error) {
            console.error('Failed to save question:', error);
            alert('Failed to save question: ' + error.message);
        }
    };

    const handleDeleteQuestion = async (id) => {
        if (!confirm('Are you sure you want to delete this question?')) return;
        try {
            await deleteQuestion(id);
            fetchQuestions();
        } catch (error) {
            console.error('Failed to delete question:', error);
            alert('Failed to delete question: ' + error.message);
        }
    };

    const handleImportQuestions = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: async (results) => {
                try {
                    const newQuestions = results.data.map(row => ({
                        text: row.text,
                        type: row.type?.toLowerCase() || 'mcq',
                        difficulty: row.difficulty?.toLowerCase() || 'easy',
                        marks: parseInt(row.marks || 1),
                        options: [row.option_a, row.option_b, row.option_c, row.option_d].filter(Boolean),
                        correct_answer: parseInt(row.correct_answer || 0),
                        // Context
                        curriculum_code: indicator.code,
                        subject: subject?.name,
                        strand: strand?.name,
                        sub_strand: subStrand?.name,
                        content_standard: contentStandard?.code,
                        indicator: indicator.code,
                        indicator_id: indicator.id,
                        createdBy: 1
                    }));

                    if (newQuestions.length === 0) {
                        alert('No valid questions found in CSV');
                        return;
                    }

                    await createQuestionsBulk(newQuestions);
                    fetchQuestions();
                    alert(`Successfully imported ${newQuestions.length} questions`);
                } catch (error) {
                    console.error('Import failed:', error);
                    alert('Import failed: ' + error.message);
                }
            },
            error: (error) => {
                console.error('CSV Parse Error:', error);
                alert('Failed to parse CSV file');
            }
        });
        e.target.value = null;
    };

    const handleExportQuestions = () => {
        if (!questions.length) {
            alert('No questions to export');
            return;
        }

        const csvData = questions.map(q => ({
            text: q.text,
            type: q.qtype,
            difficulty: q.difficulty,
            marks: q.marks,
            option_a: 'Option A',
            option_b: 'Option B',
            option_c: 'Option C',
            option_d: 'Option D',
            correct_answer: q.correct_answer || 0
        }));

        const csv = Papa.unparse(csvData);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `${indicator.code}_questions.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleDownloadTemplate = () => {
        const template = [
            {
                text: 'What is 2+2?',
                type: 'mcq',
                difficulty: 'easy',
                marks: 1,
                option_a: '3',
                option_b: '4',
                option_c: '5',
                option_d: '6',
                correct_answer: 1
            },
            {
                text: 'Describe the water cycle.',
                type: 'essay',
                difficulty: 'medium',
                marks: 5,
                option_a: '',
                option_b: '',
                option_c: '',
                option_d: '',
                correct_answer: 0
            }
        ];

        const csv = Papa.unparse(template);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'questions_template.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (!indicator) return null;

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                    <span className="bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded text-xs font-mono">
                        {indicator.code}
                    </span>
                    <span className="text-slate-400 text-xs uppercase tracking-wider">Indicator</span>
                </div>
                <h2 className="text-xl font-bold text-slate-50 mb-2">{indicator.description}</h2>
                <div className="text-sm text-slate-400 flex flex-wrap gap-2">
                    {subject && <span>{subject.name}</span>}
                    {strand && <span className="opacity-50">/</span>}
                    {strand && <span>{strand.name}</span>}
                    {subStrand && <span className="opacity-50">/</span>}
                    {subStrand && <span>{subStrand.name}</span>}
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                    <HelpCircle size={18} />
                    Questions ({totalQuestions})
                </h3>

                <div className="flex items-center gap-2">
                    <button
                        onClick={handleDownloadTemplate}
                        className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-700 rounded transition-colors"
                        title="Download Template"
                    >
                        <FileText size={18} />
                    </button>

                    <label className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded transition-colors cursor-pointer" title="Import CSV">
                        <Upload size={18} />
                        <input type="file" accept=".csv" className="hidden" onChange={handleImportQuestions} />
                    </label>

                    <button
                        onClick={handleExportQuestions}
                        className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors"
                        title="Export CSV"
                    >
                        <Download size={18} />
                    </button>

                    <div className="w-px h-6 bg-slate-600 mx-1"></div>

                    <button
                        onClick={() => {
                            setEditingQuestion(null);
                            setIsQuestionModalOpen(true);
                        }}
                        className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors text-sm font-medium"
                    >
                        <Plus size={16} />
                        Add Question
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto min-h-0 pr-2">
                {loading ? (
                    <div className="text-center py-12 text-slate-500">Loading questions...</div>
                ) : (
                    <>
                        <QuestionList
                            questions={questions}
                            onEdit={async (q) => {
                                try {
                                    const fullQuestion = await getQuestion(q.id);
                                    setEditingQuestion(fullQuestion);
                                    setIsQuestionModalOpen(true);
                                } catch (error) {
                                    console.error('Failed to load question details:', error);
                                    alert('Failed to load question details: ' + error.message);
                                }
                            }}
                            onDelete={handleDeleteQuestion}
                        />

                        {/* Pagination Controls */}
                        {totalQuestions > 0 && (
                            <div className="flex items-center justify-between mt-4 px-2 py-3 bg-slate-800/30 rounded-lg border border-slate-700/50">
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

            {/* Modal */}
            {isQuestionModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-700 shadow-xl">
                        <div className="px-6 py-4 border-b border-slate-700 flex items-center justify-between sticky top-0 bg-slate-800 z-10">
                            <h3 className="text-lg font-bold text-slate-50">
                                {editingQuestion ? 'Edit Question' : 'Add New Question'}
                            </h3>
                            <button
                                onClick={() => setIsQuestionModalOpen(false)}
                                className="text-slate-400 hover:text-white"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="p-6">
                            <QuestionForm
                                initialData={editingQuestion || {
                                    curriculum_code: indicator.code,
                                    subject: subject?.name,
                                    category: strand?.name,
                                    strand: strand?.name,
                                    sub_strand: subStrand?.name,
                                    content_standard: contentStandard?.code,
                                    indicator: indicator.code,
                                    indicator_id: indicator.id,
                                    type: 'mcq',
                                    difficulty: 1,
                                    time_limit: 60,
                                    options: ['', '', '', ''],
                                    correct_answer: 0
                                }}
                                isCurriculumLocked={true}
                                onSubmit={handleQuestionSubmit}
                                onCancel={() => setIsQuestionModalOpen(false)}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default IndicatorView;
