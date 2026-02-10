import React, { useState, useEffect } from 'react';
import { getSubjects } from '../../api';

const ExamDetailsForm = ({ data, onChange }) => {
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchSubjects();
    }, []);

    const fetchSubjects = async () => {
        setLoading(true);
        try {
            const data = await getSubjects();
            setSubjects(data || []);
        } catch (error) {
            console.error('Failed to fetch subjects:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field, value) => {
        onChange({ [field]: value });
    };

    return (
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
            <h2 className="text-lg font-semibold text-slate-200 mb-6">Exam Details</h2>

            <div className="space-y-4">
                {/* Title */}
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                        Exam Title <span className="text-red-400">*</span>
                    </label>
                    <input
                        type="text"
                        value={data.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                        placeholder="e.g., End of Term 1 Exam - Mathematics"
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                {/* Subject */}
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                        Subject <span className="text-red-400">*</span>
                    </label>
                    <select
                        value={data.subjectId}
                        onChange={(e) => handleChange('subjectId', e.target.value)}
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <option value="">Select a subject</option>
                        {subjects.map(subject => (
                            <option key={subject.id} value={subject.id}>
                                {subject.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Duration */}
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                        Duration (minutes) <span className="text-red-400">*</span>
                    </label>
                    <input
                        type="number"
                        value={data.duration}
                        onChange={(e) => handleChange('duration', parseInt(e.target.value) || 60)}
                        min="1"
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                {/* Total Marks */}
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                        Total Marks (optional)
                    </label>
                    <input
                        type="number"
                        value={data.totalMarks || ''}
                        onChange={(e) => handleChange('totalMarks', e.target.value ? parseInt(e.target.value) : null)}
                        min="1"
                        placeholder="Auto-calculated from questions"
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                {/* Instructions */}
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                        Instructions (optional)
                    </label>
                    <textarea
                        value={data.instructions}
                        onChange={(e) => handleChange('instructions', e.target.value)}
                        rows="4"
                        placeholder="Enter exam instructions for students..."
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                </div>
            </div>

            <div className="mt-6 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded">
                <p className="text-sm text-indigo-300">
                    <strong>Tip:</strong> Make sure to select the correct subject as it will help filter questions in the next step.
                </p>
            </div>
        </div>
    );
};

export default ExamDetailsForm;
