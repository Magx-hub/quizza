import React from 'react';
import { BarChart3, PieChart, Target, AlertTriangle } from 'lucide-react';

const ExamAnalytics = ({ questions }) => {
    if (!questions || questions.length === 0) return null;

    // Calculate distributions
    const difficultyDist = questions.reduce((acc, q) => {
        const diff = q.difficulty || 'medium';
        acc[diff] = (acc[diff] || 0) + 1;
        return acc;
    }, { easy: 0, medium: 0, hard: 0 });

    const strandDist = questions.reduce((acc, q) => {
        const strand = q.strand || 'Uncategorized';
        acc[strand] = (acc[strand] || 0) + 1;
        return acc;
    }, {});

    const totalQuestions = questions.length;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Topic Distribution */}
                <div className="bg-slate-800 rounded-lg p-5 border border-slate-700">
                    <div className="flex items-center gap-2 mb-4">
                        <Target size={18} className="text-indigo-400" />
                        <h3 className="font-semibold text-slate-200">Topic Coverage</h3>
                    </div>
                    <div className="space-y-3">
                        {Object.entries(strandDist).map(([strand, count]) => (
                            <div key={strand}>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-slate-400 truncate pr-4">{strand}</span>
                                    <span className="text-slate-200 font-medium">{count} ({Math.round((count / totalQuestions) * 100)}%)</span>
                                </div>
                                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                                        style={{ width: `${(count / totalQuestions) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Difficulty Balance */}
                <div className="bg-slate-800 rounded-lg p-5 border border-slate-700">
                    <div className="flex items-center gap-2 mb-4">
                        <BarChart3 size={18} className="text-emerald-400" />
                        <h3 className="font-semibold text-slate-200">Difficulty Balance</h3>
                    </div>
                    <div className="space-y-4">
                        {['easy', 'medium', 'hard'].map(diff => (
                            <div key={diff} className="flex items-center gap-3">
                                <div className="w-16 text-xs text-slate-400 capitalize">{diff}</div>
                                <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ${diff === 'easy' ? 'bg-emerald-500' :
                                                diff === 'medium' ? 'bg-amber-500' : 'bg-red-500'
                                            }`}
                                        style={{ width: `${(difficultyDist[diff] / totalQuestions) * 100}%` }}
                                    />
                                </div>
                                <div className="w-10 text-right text-xs text-slate-200 font-medium">
                                    {difficultyDist[diff]}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Insights */}
                    <div className="mt-6 pt-4 border-t border-slate-700">
                        <div className="flex items-start gap-2 text-xs">
                            <AlertTriangle size={14} className="text-amber-500 mt-0.5" />
                            <div className="text-slate-400">
                                {difficultyDist.hard > difficultyDist.easy ? (
                                    <p>This exam leans towards a <span className="text-amber-400">higher difficulty</span>. Consider adding more 'easy' questions for balance.</p>
                                ) : difficultyDist.easy > difficultyDist.medium + difficultyDist.hard ? (
                                    <p>This exam might be <span className="text-emerald-400">too easy</span>. Consider increasing the challenge.</p>
                                ) : (
                                    <p>Difficulty is <span className="text-emerald-400">well-balanced</span> across all levels.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExamAnalytics;
