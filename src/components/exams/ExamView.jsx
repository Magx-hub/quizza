import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, FileText, Award, Edit, Trash2, Printer, BarChart3, List } from 'lucide-react';
import { getExamWithQuestions, deleteExam } from '../../api';
import ExamAnalytics from './ExamAnalytics';
import './PrintExam.css';

const ExamView = ({ examId, onBack, onEdit }) => {
    const [examData, setExamData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('questions'); // 'questions' or 'analytics'

    useEffect(() => {
        fetchExam();
    }, [examId]);

    const fetchExam = async () => {
        setLoading(true);
        try {
            const data = await getExamWithQuestions(examId);
            setExamData(data);
        } catch (error) {
            console.error('Failed to fetch exam:', error);
            alert('Failed to load exam details');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this exam?')) return;

        try {
            await deleteExam(examId);
            alert('Exam deleted successfully');
            onBack();
        } catch (error) {
            console.error('Failed to delete exam:', error);
            alert('Failed to delete exam');
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (loading) {
        return (
            <div className="h-full flex items-center justify-center bg-slate-900">
                <div className="text-slate-400">Loading exam...</div>
            </div>
        );
    }

    if (!examData) {
        return (
            <div className="h-full flex items-center justify-center bg-slate-900">
                <div className="text-slate-400">Exam not found</div>
            </div>
        );
    }

    const { exam, questions } = examData;
    const totalMarks = questions.reduce((sum, q) => sum + (q.marks || 0), 0);
    const mcqCount = questions.filter(q => q.qtype === 'mcq').length;
    const essayCount = questions.filter(q => q.qtype === 'essay').length;

    return (
        <React.Fragment>
            <div className="h-full flex flex-col bg-slate-900 no-print">
                {/* Header */}
                <div className="bg-slate-800 border-b border-slate-700 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={onBack}
                                className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-700 rounded transition-colors"
                            >
                                <ArrowLeft size={20} />
                            </button>
                            <div>
                                <h1 className="text-xl font-bold text-slate-50">{exam.title}</h1>
                                <p className="text-sm text-slate-400">Exam Details</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={handlePrint}
                                className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-slate-200 rounded hover:bg-slate-600 transition-colors"
                            >
                                <Printer size={16} />
                                Print
                            </button>
                            <button
                                onClick={onEdit}
                                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
                            >
                                <Edit size={16} />
                                Edit
                            </button>
                            <button
                                onClick={handleDelete}
                                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                            >
                                <Trash2 size={16} />
                                Delete
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    <div className="max-w-5xl mx-auto space-y-6">
                        {/* Exam Info Card */}
                        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
                            <h2 className="text-lg font-semibold text-slate-200 mb-4">Exam Information</h2>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div>
                                    <p className="text-sm text-slate-400 mb-1">Duration</p>
                                    <div className="flex items-center gap-2 text-slate-200">
                                        <Clock size={16} />
                                        <span>{exam.duration} minutes</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-400 mb-1">Total Marks</p>
                                    <div className="flex items-center gap-2 text-slate-200">
                                        <Award size={16} />
                                        <span>{exam.total_marks || totalMarks} marks</span>
                                    </div>
                                </div>
                            </div>

                            {exam.instructions && (
                                <div>
                                    <p className="text-sm text-slate-400 mb-2">Instructions</p>
                                    <div className="bg-slate-900 rounded p-3 text-sm text-slate-300 whitespace-pre-wrap">
                                        {exam.instructions}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Tabs */}
                        <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700 w-fit">
                            <button
                                onClick={() => setActiveTab('questions')}
                                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${activeTab === 'questions'
                                    ? 'bg-indigo-600 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'
                                    }`}
                            >
                                <List size={16} />
                                Questions
                            </button>
                            <button
                                onClick={() => setActiveTab('analytics')}
                                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${activeTab === 'analytics'
                                    ? 'bg-indigo-600 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'
                                    }`}
                            >
                                <BarChart3 size={16} />
                                Analytics
                            </button>
                        </div>

                        {activeTab === 'analytics' ? (
                            <ExamAnalytics questions={questions} />
                        ) : (
                            /* Questions List */
                            <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
                                <h2 className="text-lg font-semibold text-slate-200 mb-4">
                                    Questions ({questions.length})
                                </h2>

                                {questions.length === 0 ? (
                                    <div className="text-center py-12 text-slate-400">
                                        <FileText size={48} className="mx-auto mb-3 opacity-20" />
                                        <p>No questions in this exam</p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {questions.map((question, index) => (
                                            <div
                                                key={question.id}
                                                className="bg-slate-900 rounded p-4 border border-slate-700"
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                                        {index + 1}
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <span className="bg-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded uppercase font-bold">
                                                                {question.qtype}
                                                            </span>
                                                            <span className={`text-xs px-2 py-0.5 rounded font-medium ${question.difficulty === 'easy' ? 'bg-green-500/10 text-green-400' :
                                                                question.difficulty === 'medium' ? 'bg-yellow-500/10 text-yellow-400' :
                                                                    'bg-red-500/10 text-red-400'
                                                                }`}>
                                                                {question.difficulty}
                                                            </span>
                                                            <span className="text-xs text-slate-400">
                                                                {question.marks} mark{question.marks !== 1 ? 's' : ''}
                                                            </span>
                                                        </div>
                                                        <p className="text-slate-200 mb-2">{question.text}</p>

                                                        {question.image_path && (
                                                            <div className="mb-4">
                                                                <img
                                                                    src={question.image_path}
                                                                    alt="Question context"
                                                                    className="max-w-full h-auto max-h-64 rounded-lg border border-slate-700"
                                                                />
                                                            </div>
                                                        )}

                                                        {question.options && question.options.length > 0 && (
                                                            <div className="mt-3 space-y-1">
                                                                {question.options.map((option) => (
                                                                    <div
                                                                        key={option.label}
                                                                        className={`text-sm px-3 py-2 rounded ${option.is_correct
                                                                            ? 'bg-green-500/10 text-green-300 border border-green-500/20'
                                                                            : 'bg-slate-800 text-slate-400'
                                                                            }`}
                                                                    >
                                                                        <span className="font-semibold">{option.label}.</span> {option.text}
                                                                        {option.is_correct && (
                                                                            <span className="ml-2 text-xs text-green-400">✓ Correct</span>
                                                                        )}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Hidden Print Section */}
            <div id="print-section">
                <div className="exam-header">
                    <h1 className="exam-title">{exam.title}</h1>
                    <div className="student-info">
                        <div className="flex-1 flex items-end">
                            <span className="font-bold mr-2">NAME:</span>
                            <div className="underline-field"></div>
                        </div>
                        <div className="w-1/4 flex items-end">
                            <span className="font-bold mr-2">INDEX NO:</span>
                            <div className="underline-field"></div>
                        </div>
                    </div>
                    <div className="exam-meta">
                        <span><strong>DURATION:</strong> {exam.duration} Minutes</span>
                        <span><strong>TOTAL MARKS:</strong> {exam.total_marks || totalMarks}</span>
                    </div>
                </div>

                {exam.instructions && (
                    <div className="exam-instructions">
                        <strong>INSTRUCTIONS:</strong><br />
                        {exam.instructions}
                    </div>
                )}

                <div className="questions-list">
                    {questions.map((question, index) => {
                        const showSectionHeader = index === 0 || questions[index - 1].qtype !== question.qtype;
                        return (
                            <React.Fragment key={question.id}>
                                {showSectionHeader && (
                                    <div className="font-bold text-center border-y py-2 my-4 text-lg">
                                        SECTION {question.qtype === 'mcq' ? 'A (OBJECTIVE)' : 'B (ESSAY)'}
                                    </div>
                                )}
                                <div className="question-item">
                                    <div className="question-marks">[{question.marks}m]</div>
                                    <div className="flex gap-2">
                                        <span className="question-number">{index + 1}.</span>
                                        <div className="flex-1">
                                            <p>{question.text}</p>

                                            {question.image_path && (
                                                <div className="my-3">
                                                    <img
                                                        src={question.image_path}
                                                        alt=""
                                                        className="max-width-100 h-auto max-h-48"
                                                    />
                                                </div>
                                            )}

                                            {question.options && question.options.length > 0 && (
                                                <div className="options-grid">
                                                    {question.options.map((option) => (
                                                        <div key={option.label}>
                                                            {option.label}) {option.text}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>
        </React.Fragment>
    );
};

export default ExamView;
