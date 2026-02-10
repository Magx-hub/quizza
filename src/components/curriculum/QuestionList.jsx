import React from 'react';
import { Edit2, Trash2, FileText, Image as ImageIcon } from 'lucide-react';

const QuestionList = ({ questions, onEdit, onDelete }) => {
    if (!questions || questions.length === 0) {
        return (
            <div className="text-center py-12 text-slate-400 bg-slate-800/30 rounded-lg border border-slate-700 border-dashed">
                <FileText size={48} className="mx-auto mb-3 opacity-20" />
                <p>No questions found for this indicator.</p>
                <p className="text-sm mt-2 opacity-60">Click "Add Question" to create one.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-lg border border-slate-700">
            <table className="w-full text-left text-sm text-slate-400">
                <thead className="bg-slate-800 text-slate-200 uppercase font-medium">
                    <tr>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">Question</th>
                        <th className="px-4 py-3">Difficulty</th>
                        <th className="px-4 py-3">Marks</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-700 bg-slate-800/50">
                    {questions.map((question) => (
                        <tr key={question.id} className="hover:bg-slate-700/50 transition-colors">
                            <td className="px-4 py-3 whitespace-nowrap">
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
                            <td className="px-4 py-3 whitespace-nowrap">
                                <span className={`text-xs px-2 py-0.5 rounded font-medium ${question.difficulty === 'easy' ? 'bg-green-500/10 text-green-400' :
                                    question.difficulty === 'medium' ? 'bg-yellow-500/10 text-yellow-400' :
                                        'bg-red-500/10 text-red-400'
                                    }`}>
                                    {question.difficulty}
                                </span>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap font-mono text-slate-300">
                                {question.marks}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-right">
                                <div className="flex items-center justify-end gap-2">
                                    <button
                                        onClick={() => onEdit(question)}
                                        className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded transition-colors"
                                        title="Edit"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => onDelete(question.id)}
                                        className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default QuestionList;
