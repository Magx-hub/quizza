import React, { useState } from 'react';
import { Layout, Bell, User, Search, Calendar, FileText, BarChart3, Users as UsersIcon, BookOpen, Home, FileQuestion, GraduationCap, Shield, Layers } from 'lucide-react';
import Dashboard from './components/Dashboard';
import QuickActions from './components/QuickActions';
import Houses from './components/Houses';
import Contestants from './components/Contestants';
import Curriculum from './components/Curriculum';
import Users from './components/Users';
import ExamList from './components/exams/ExamList';
import ExamBuilder from './components/exams/ExamBuilder';
import ExamView from './components/exams/ExamView';
import StudyNotesList from './components/notes/StudyNotesList';
import StudyNotesBuilder from './components/notes/StudyNotesBuilder';
import StudyNotesViewer from './components/notes/StudyNotesViewer';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showExamBuilder, setShowExamBuilder] = useState(false);
  const [viewingExamId, setViewingExamId] = useState(null);
  const [showNoteBuilder, setShowNoteBuilder] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [showNoteViewer, setShowNoteViewer] = useState(false);
  const [viewingNoteId, setViewingNoteId] = useState(null);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <Layout size={20} /> },
    { id: 'users', label: 'Users', icon: <Shield size={20} /> },
    { id: 'houses', label: 'Houses', icon: <Home size={20} /> },
    { id: 'contestants', label: 'Contestants', icon: <UsersIcon size={20} /> },
    { id: 'curriculum', label: 'Curriculum', icon: <BookOpen size={20} /> },
    { id: 'notes', label: 'Study Notes', icon: <Layers size={20} /> },
    { id: 'exams', label: 'Exams', icon: <FileText size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Top Navigation Bar - Dark Theme */}
      <header className="bg-slate-800 border-b border-slate-600 sticky top-0 z-50 no-print">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Logo and Title */}
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <span className="text-slate-50 font-bold text-sm">QM</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-50">QuizMaster Pro</h1>
                  <p className="text-xs text-slate-400">Academic Year 2024</p>
                </div>
              </div>
            </div>

            {/* Center: Search */}
            <div className="hidden lg:block flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Search notes, questions, students, or classes..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-50 placeholder-slate-400"
                />
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg hover:bg-slate-700 relative">
                <Bell size={20} className="text-slate-300" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <div className="hidden sm:flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <User size={18} className="text-slate-50" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-50">Dr. Sarah Chen</p>
                  <p className="text-xs text-slate-400">Mathematics Department</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation - Dark Theme */}
        <nav className="border-b border-slate-600 overflow-x-auto">
          <div className="flex space-x-1 px-4 sm:px-6 lg:px-8 min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-400 bg-slate-700/30'
                  : 'border-transparent text-slate-300 hover:text-slate-50 hover:border-slate-600'
                  }`}
              >
                {tab.icon}
                <span className="ml-2">{tab.label}</span>
                {tab.id === 'notes' && (
                  <span className="ml-2 bg-indigo-500/20 text-indigo-400 text-xs font-medium px-2 py-0.5 rounded-full">
                    New
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="px-4 sm:px-6 lg:px-8 py-6">
        {/* Quick Actions Banner - Dark Theme */}
        <div className="no-print">
          <QuickActions />
        </div>

        {/* Main Content */}
        <div className="mt-6">
          <React.Fragment>
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'users' && <Users />}
            {activeTab === 'houses' && <Houses />}
            {activeTab === 'contestants' && <Contestants />}
            {activeTab === 'curriculum' && <Curriculum />}

            {activeTab === 'notes' && !showNoteBuilder && !showNoteViewer && (
              <StudyNotesList
                onCreateNote={() => {
                  setEditingNoteId(null);
                  setShowNoteBuilder(true);
                }}
                onEditNote={(id) => {
                  setEditingNoteId(id);
                  setShowNoteBuilder(true);
                }}
                onViewNote={(id) => {
                  setViewingNoteId(id);
                  setShowNoteViewer(true);
                }}
              />
            )}
            {activeTab === 'notes' && showNoteBuilder && (
              <StudyNotesBuilder
                noteId={editingNoteId}
                onClose={() => setShowNoteBuilder(false)}
              />
            )}
            {activeTab === 'notes' && showNoteViewer && (
              <StudyNotesViewer
                noteId={viewingNoteId}
                onClose={() => setShowNoteViewer(false)}
              />
            )}

            {activeTab === 'exams' && !showExamBuilder && !viewingExamId && (
              <ExamList
                onCreateExam={() => setShowExamBuilder(true)}
                onViewExam={(examId) => setViewingExamId(examId)}
              />
            )}
            {activeTab === 'exams' && showExamBuilder && (
              <ExamBuilder onClose={() => setShowExamBuilder(false)} />
            )}
            {activeTab === 'exams' && viewingExamId && (
              <ExamView
                examId={viewingExamId}
                onBack={() => setViewingExamId(null)}
                onEdit={() => {
                  setViewingExamId(null);
                  setShowExamBuilder(true);
                }}
              />
            )}
          </React.Fragment>
        </div>
      </main>
    </div>
  );
}

export default App;
