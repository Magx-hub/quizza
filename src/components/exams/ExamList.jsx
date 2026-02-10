import React, { useState, useEffect } from 'react';
import { Plus, FileText, Clock, Trash2, Edit, Copy, CheckCircle, Clock3 } from 'lucide-react';
import { getExams, deleteExam, duplicateExam } from '../../api';

const ExamList = ({ onCreateExam, onViewExam }) => {
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchExams();
    }, []);

    const fetchExams = async () => {
        setLoading(true);
        try {
            const data = await getExams();
            setExams(data || []);
        } catch (error) {
            console.error('Failed to fetch exams:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (examId) => {
        if (!confirm('Are you sure you want to delete this exam?')) return;

        try {
            await deleteExam(examId);
            setExams(exams.filter(e => e.id !== examId));
        } catch (error) {
            console.error('Failed to delete exam:', error);
            alert('Failed to delete exam');
        }
    };

    const handleDuplicate = async (examId) => {
        try {
            await duplicateExam(examId);
            fetchExams(); // Refresh the list
        } catch (error) {
            console.error('Failed to duplicate exam:', error);
            alert('Failed to duplicate exam');
        }
    };

    return (
        <div className="h-full flex flex-col bg-slate-900">
            {/* Header */}
            <div className="bg-slate-800 border-b border-slate-700 px-6 py-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-50">Exams</h1>
                        <p className="text-sm text-slate-400 mt-1">
                            Manage and create exams
                        </p>
                    </div>
                    <button
                        onClick={onCreateExam}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
                    >
                        <Plus size={18} />
                        Create Exam
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-6xl mx-auto">
                    {loading ? (
                        <div className="text-center py-12 text-slate-400">Loading exams...</div>
                    ) : exams.length === 0 ? (
                        <div className="text-center py-12">
                            <FileText size={64} className="mx-auto mb-4 text-slate-600" />
                            <h3 className="text-lg font-semibold text-slate-300 mb-2">No exams yet</h3>
                            <p className="text-slate-400 mb-6">Get started by creating your first exam</p>
                            <button
                                onClick={onCreateExam}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
                            >
                                <Plus size={18} />
                                Create Exam
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {exams.map((exam) => (
                                <div
                                    key={exam.id}
                                    className="bg-slate-800 border border-slate-700 rounded-lg p-5 hover:border-indigo-500/50 transition-colors"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-lg font-semibold text-slate-200 line-clamp-2">
                                            {exam.title}
                                        </h3>
                                        <div className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${exam.status === 'published'
                                                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                                                : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                                            }`}>
                                            {exam.status === 'published' ? (
                                                <CheckCircle size={10} />
                                            ) : (
                                                <Clock3 size={10} />
                                            )}
                                            {exam.status || 'draft'}
                                        </div>
                                    </div>

                                    <div className="space-y-2 mb-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-400">
                                            <Clock size={14} />
                                            <span>{exam.duration} minutes</span>
                                        </div>
                                        {exam.total_marks && (
                                            <div className="flex items-center gap-2 text-sm text-slate-400">
                                                <FileText size={14} />
                                                <span>{exam.total_marks} marks</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2 pt-3 border-t border-slate-700">
                                        <button
                                            onClick={() => onViewExam(exam.id)}
                                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-700 text-slate-300 rounded hover:bg-slate-600 transition-colors text-sm"
                                        >
                                            <FileText size={14} />
                                            View
                                        </button>
                                        <button
                                            onClick={onCreateExam}
                                            className="flex items-center justify-center gap-2 px-3 py-2 bg-slate-700 text-slate-300 rounded hover:bg-slate-600 transition-colors text-sm"
                                            title="Edit Exam"
                                        >
                                            <Edit size={14} />
                                        </button>
                                        <button
                                            onClick={() => handleDuplicate(exam.id)}
                                            className="flex items-center justify-center gap-2 px-3 py-2 bg-slate-700 text-slate-300 rounded hover:bg-slate-600 transition-colors text-sm"
                                            title="Duplicate Exam"
                                        >
                                            <Copy size={14} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(exam.id)}
                                            className="flex items-center justify-center gap-2 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ExamList;
