import React, { useState, useEffect } from 'react';
import {
    Plus, Search, Calendar, ChevronRight,
    MoreVertical, Trash2, Edit3, BookOpen,
    Layers, Clock, Filter
} from 'lucide-react';
import { getAllStudyNotes, deleteStudyNote } from '../../api';

const StudyNotesList = ({ onCreateNote, onEditNote, onViewNote }) => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        setLoading(true);
        try {
            const data = await getAllStudyNotes();
            setNotes(data);
        } catch (err) {
            console.error('Error fetching study notes:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this study note?')) return;
        try {
            await deleteStudyNote(id);
            fetchNotes();
        } catch (err) {
            console.error('Error deleting study note:', err);
        }
    };

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-black text-slate-50 uppercase tracking-tight">Study Notes</h2>
                    <p className="text-slate-400 text-sm">Create and manage your educational slides and summaries.</p>
                </div>
                <button
                    onClick={onCreateNote}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
                >
                    <Plus size={20} />
                    Create New Note
                </button>
            </div>

            {/* Filters & Search */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search notes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-200"
                    />
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 border border-slate-700 rounded-2xl text-slate-400 font-bold hover:bg-slate-750 transition-all">
                    <Filter size={20} />
                    Filters
                </button>
            </div>

            {loading ? (
                <div className="py-20 text-center">
                    <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-500 font-bold">Loading your notes...</p>
                </div>
            ) : filteredNotes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredNotes.map((note) => (
                        <div
                            key={note.id}
                            className="bg-slate-800 border border-slate-700 rounded-[2rem] p-6 hover:border-indigo-500/50 transition-all group relative overflow-hidden"
                        >
                            {/* Decorative Background */}
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-all"></div>

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400">
                                        <Layers size={24} />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => onViewNote(note.id)}
                                            className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-green-400 transition-all"
                                            title="View Note"
                                        >
                                            <BookOpen size={18} />
                                        </button>
                                        <button
                                            onClick={() => onEditNote(note.id)}
                                            className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-indigo-400 transition-all"
                                        >
                                            <Edit3 size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(note.id)}
                                            className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-red-400 transition-all"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>

                                <h3 className="text-xl font-black text-slate-50 mb-2 group-hover:text-indigo-400 transition-colors">
                                    {note.title}
                                </h3>

                                <div className="flex-1">
                                    <div className="flex items-center gap-2 text-slate-500 text-xs font-bold mb-4">
                                        <Clock size={14} />
                                        <span>Last edited {new Date(note.created_at).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => onEditNote(note.id)}
                                    className="w-full flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl text-slate-400 group-hover:text-indigo-400 group-hover:bg-indigo-500/5 transition-all mt-4"
                                >
                                    <span className="font-bold text-sm">Open Editor</span>
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="py-20 bg-slate-800/50 border-2 border-dashed border-slate-700 rounded-[3rem] text-center">
                    <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                        <BookOpen size={40} className="text-slate-600" />
                    </div>
                    <h3 className="text-xl font-black text-slate-300 mb-2">No Study Notes Found</h3>
                    <p className="text-slate-500 max-w-sm mx-auto mb-8 font-medium">
                        You haven't created any study notes yet. Start by creating a set of slides for your curriculum.
                    </p>
                    <button
                        onClick={onCreateNote}
                        className="bg-slate-700 hover:bg-slate-600 text-slate-200 px-8 py-3 rounded-2xl font-black transition-all active:scale-95"
                    >
                        Create My First Note
                    </button>
                </div>
            )}
        </div>
    );
};

export default StudyNotesList;
