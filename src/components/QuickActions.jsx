import React from 'react';
import { Plus, Clock, Users, Download, Share2, Zap, FileQuestion, BookOpen, Shield, GraduationCap } from 'lucide-react';

const QuickActions = () => {
  const actions = [
    {
      id: 1,
      title: 'Add Question',
      description: 'Add to question bank',
      icon: <FileQuestion className="text-indigo-400" size={24} />,
      color: 'bg-indigo-500/10 border-indigo-500/20',
      primary: true,
    },
    {
      id: 2,
      title: 'Create Exam',
      description: 'Create new assessment',
      icon: <Plus className="text-emerald-400" size={24} />,
      color: 'bg-emerald-500/10 border-emerald-500/20',
      primary: true,
    },
    {
      id: 3,
      title: 'Add Curriculum',
      description: 'Update syllabus data',
      icon: <BookOpen className="text-amber-400" size={24} />,
      color: 'bg-amber-500/10 border-amber-500/20',
    },
    {
      id: 4,
      title: 'Manage Users',
      description: 'Administer accounts',
      icon: <Shield className="text-red-400" size={24} />,
      color: 'bg-red-500/10 border-red-500/20',
    },
    {
      id: 5,
      title: 'Generate Paper',
      description: 'Create printable test',
      icon: <GraduationCap className="text-blue-400" size={24} />,
      color: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      id: 6,
      title: 'Live Monitor',
      description: 'Watch active exams',
      icon: <Zap className="text-purple-400" size={24} />,
      color: 'bg-purple-500/10 border-purple-500/20',
      badge: '3 active',
    },
  ];

  return (
    <div className="bg-gradient-to-r from-indigo-500/10 to-emerald-500/10 border border-indigo-500/20 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">Quick Actions</h2>
          <p className="text-sm text-slate-300">What would you like to do today?</p>
        </div>
        <div className="text-sm text-slate-400">
          <span className="font-medium text-indigo-400">Tip:</span> Press / to search
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {actions.map((action) => (
          <button
            key={action.id}
            className={`${action.color} rounded-lg p-4 border text-left hover:shadow-md transition-all duration-200 ${action.primary ? 'ring-2 ring-indigo-500 ring-offset-2' : ''}`}
          >
            <div className="flex items-start justify-between">
              <div>
                {action.icon}
                <h3 className="font-medium text-slate-50 mt-2">{action.title}</h3>
                <p className="text-sm text-slate-300 mt-1">{action.description}</p>
              </div>
              {action.badge && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-700 text-slate-50">
                  {action.badge}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
