const fs = require('fs');
const path = require('path');

const content = `import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import {
    Layout, Plus, Save, Trash2, ChevronLeft, ChevronRight,
    Image as ImageIcon, Type, LayoutTemplate, Settings,
    PlusCircle, X, Check, Target, BookOpen, Search, XCircle
} from 'lucide-react';
import {
    createStudyNote, getStudyNote, createSlide, updateStudyNote,
    updateSlide, deleteSlide, getSlidesByNote,
    getIndicators, getContentStandards, getQuestions
} from '../../api';

const StudyNotesBuilder = ({ noteId, onClose }) => {
    const [title, setTitle] = useState('');
    const [indicatorId, setIndicatorId] = useState(null);
    const [contentStandardId, setContentStandardId] = useState(null);
    const [slides, setSlides] = useState([{
        id: 'temp-' + Date.now(),
        content: '',
        image_path: null,
        position: 0,
        is_flashcard: false,
        flashcard_answer: null,
        linked_questions: null,
    }]);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [isSaving, setIsSaving] = useState(false);
    const [indicators, setIndicators] = useState([]);
    const [standards, setStandards] = useState([]);
    const [showPreview, setShowPreview] = useState(false);
    const [showQuestionSelector, setShowQuestionSelector] = useState(false);
    const [questions, setQuestions] = useState([]);
    const [searchQuestions, setSearchQuestions] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [ind, std] = await Promise.all([
                    getIndicators(),
                    getContentStandards()
                ]);
                setIndicators(ind);
                setStandards(std);

                if (noteId) {
                    const note = await getStudyNote(noteId);
                    setTitle(note.title);
                    setIndicatorId(note.indicator_id);
                    setContentStandardId(note.content_standard_id);

                    const slidesData = await getSlidesByNote(noteId);
                    if (slidesData && slidesData.length > 0) {
                        setSlides(slidesData.map(s => ({
                            ...s,
                            id: s.id,
                            is_flashcard: s.is_flashcard || false,
                            flashcard_answer: s.flashcard_answer || null,
                            linked_questions: s.linked_questions || null,
                        })));
                    }
                }
            } catch (err) {
                console.error('Error fetching study note data:', err);
            }
        };
        fetchData();
    }, [noteId]);

    const addSlide = () => {
        const newSlide = {
            id: 'temp-' + Date.now(),
            content: '',
            image_path: null,
            position: slides.length,
            is_flashcard: false,
            flashcard_answer: null,
            linked_questions: null,
        };
        setSlides([...slides, newSlide]);
        setCurrentSlideIndex(slides.length);
    };

    const updateCurrentSlide = (updates) => {
        const updatedSlides = [...slides];
        updatedSlides[currentSlideIndex] = { ...updatedSlides[currentSlideIndex], ...updates };
        setSlides(updatedSlides);
    };

    const removeSlide = (index) => {
        if (slides.length <= 1) return;
        const updatedSlides = slides.filter((_, i) => i !== index);
        setSlides(updatedSlides);
        if (currentSlideIndex >= updatedSlides.length) {
            setCurrentSlideIndex(updatedSlides.length - 1);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            let currentNoteId = noteId;
            if (!currentNoteId) {
                currentNoteId = await createStudyNote({
                    title,
                    indicator_id: indicatorId,
                    content_standard_id: contentStandardId
                });
            } else {
                await updateStudyNote(currentNoteId, {
                    title,
                    indicator_id: indicatorId,
                    content_standard_id: contentStandardId
                });
            }

            for (let i = 0; i < slides.length; i++) {
                const slide = slides[i];
                const slideData = {
                    note_id: currentNoteId,
                    content: slide.content,
                    image_path: slide.image_path,
                    position: i,
                    is_flashcard: slide.is_flashcard,
                    flashcard_answer: slide.flashcard_answer,
                    linked_questions: slide.linked_questions,
                };

                if (slide.id.toString().startsWith('temp-')) {
                    await createSlide(slideData);
                } else {
                    await updateSlide(slide.id, slideData);
                }
            }
            setIsSaving(false);
            onClose();
        } catch (err) {
            console.error('Error saving study note:', err);
            setIsSaving(false);
        }
    };

    const handleOpenQuestionSelector = async () => {
        try {
            const allQuestions = await getQuestions();
            setQuestions(allQuestions);
            setShowQuestionSelector(true);
        } catch (err) {
            console.error('Error fetching questions:', err);
        }
    };

    const handleCloseQuestionSelector = () => {
        setShowQuestionSelector(false);
        setSearchQuestions('');
    };

    const handleQuestionSelect = (questionId) => {
        const currentSlide = slides[currentSlideIndex];
        let linkedQuestions = currentSlide.linked_questions 
            ? JSON.parse(currentSlide.linked_questions) 
            : [];
        
        if (linkedQuestions.includes(questionId)) {
            linkedQuestions = linkedQuestions.filter(id => id !== questionId);
        } else {
            linkedQuestions.push(questionId);
        }

        updateCurrentSlide({ linked_questions: JSON.stringify(linkedQuestions) });
    };

    const handleRemoveLinkedQuestion = (questionId) => {
        const currentSlide = slides[currentSlideIndex];
        const linkedQuestions = currentSlide.linked_questions 
            ? JSON.parse(currentSlide.linked_questions) 
            : [];
        
        const updatedLinkedQuestions = linkedQuestions.filter(id => id !== questionId);
        updateCurrentSlide({ linked_questions: JSON.stringify(updatedLinkedQuestions) });
    };

    const getCurrentSlideLinkedQuestions = () => {
        const currentSlide = slides[currentSlideIndex];
        return currentSlide.linked_questions 
            ? JSON.parse(currentSlide.linked_questions) 
            : [];
    };

    const filteredQuestions = questions.filter(question =>
        question.text.toLowerCase().includes(searchQuestions.toLowerCase())
    );

    const currentSlide = slides[currentSlideIndex];
    const linkedQuestionIds = getCurrentSlideLinkedQuestions();
    const linkedQuestions = questions.filter(q => linkedQuestionIds.includes(q.id));

    return (
        <div className="bg-slate-900 min-h-screen flex flex-col">
            <header className="bg-slate-800 border-b border-slate-700 h-16 flex items-center justify-between px-6 sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-lg text-slate-400">
                        <X size={20} />
                    </button>
                    <div className="h-6 w-px bg-slate-700 mx-2"></div>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Untitled Study Note"
                        className="bg-transparent text-slate-50 font-bold text-lg focus:outline-none placeholder:text-slate-600 w-64"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowPreview(!showPreview)}
                        className={"flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all " + (showPreview ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600')}
                    >
                        {showPreview ? <Layout /> : <Type />} {showPreview ? 'Editor' : 'Preview'}
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50"
                    >
                        {isSaving ? 'Saving...' : <><Save size={18} /> Save Note</>}
                    </button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                <aside className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
                    <div className="p-4 border-b border-slate-700">
                        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Slides</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {slides.map((slide, index) => (
                            <button
                                key={slide.id}
                                onClick={() => setCurrentSlideIndex(index)}
                                className={"w-full text-left p-3 rounded-xl border transition-all relative group " + (currentSlideIndex === index
                                    ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 shadow-md'
                                    : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-slate-500'
                                    )}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] font-black">{index + 1}</span>
                                    <div className="flex-1 truncate text-xs font-medium">
                                        {slide.content?.substring(0, 20) || 'Empty Slide'}
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeSlide(index);
                                    }}
                                    className="absolute -top-1 -right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                >
                                    <Trash2 size={10} />
                                </button>
                            </button>
                        ))}
                        <button
                            onClick={addSlide}
                            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300 transition-all font-bold text-xs"
                        >
                            <Plus size={16} /> Add Slide
                        </button>
                    </div>
                </aside>

                <main className="flex-1 bg-slate-900 p-8 overflow-y-auto flex flex-col items-center">
                    <div className="w-full max-w-4xl bg-slate-800 border border-slate-700 rounded-[2.5rem] shadow-2xl relative flex flex-col min-h-[500px] overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-emerald-500"></div>

                        <div className="p-12 flex-1 flex flex-col">
                            {showPreview ? (
                                <div className="prose prose-invert max-w-none text-slate-100">
                                    <ReactMarkdown>{currentSlide.content}</ReactMarkdown>
                                </div>
                            ) : (
                                <textarea
                                    value={currentSlide.content}
                                    onChange={(e) => updateCurrentSlide({ content: e.target.value })}
                                    placeholder="Start typing your slide content here..."
                                    className="flex-1 bg-transparent text-slate-100 text-2xl font-medium leading-relaxed resize-none focus:outline-none placeholder:text-slate-700"
                                />
                            )}
                        </div>

                        <div className="p-12 border-t border-slate-700 bg-slate-900/50">
                            <h4 className="text-sm font-black uppercase tracking-widest text-slate-500 mb-4">Slide Settings</h4>
                            <div className="flex items-center gap-4 mb-4">
                                <input
                                    type="checkbox"
                                    id="isFlashcard"
                                    checked={currentSlide.is_flashcard || false}
                                    onChange={(e) => updateCurrentSlide({ is_flashcard: e.target.checked })}
                                    className="h-5 w-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                                />
                                <label htmlFor="isFlashcard" className="text-slate-300 text-sm">
                                    Mark as Flashcard
                                </label>
                            </div>

                            {currentSlide.is_flashcard && (
                                <div className="mb-4">
                                    <label htmlFor="flashcardAnswer" className="block text-slate-400 text-sm font-medium mb-2">Flashcard Answer:</label>
                                    <textarea
                                        id="flashcardAnswer"
                                        value={currentSlide.flashcard_answer || ''}
                                        onChange={(e) => updateCurrentSlide({ flashcard_answer: e.target.value })}
                                        placeholder="Enter the answer for this flashcard..."
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-y"
                                        rows="3"
                                    />
                                </div>
                            )}

                            <div className="mb-4">
                                <button 
                                    onClick={handleOpenQuestionSelector}
                                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
                                >
                                    <PlusCircle size={18} /> Link Questions
                                </button>
                                
                                {linkedQuestions.length > 0 && (
                                    <div className="mt-4 space-y-2">
                                        <h5 className="text-slate-400 text-sm font-medium">Linked Questions:</h5>
                                        {linkedQuestions.map(question => (
                                            <div 
                                                key={question.id} 
                                                className="flex items-center justify-between bg-slate-700 rounded-lg px-3 py-2 text-sm"
                                            >
                                                <span className="text-slate-200 truncate flex-1">{question.text}</span>
                                                <button
                                                    onClick={() => handleRemoveLinkedQuestion(question.id)}
                                                    className="ml-2 text-red-400 hover:text-red-300 transition-colors"
                                                >
                                                    <XCircle size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="px-12 py-6 bg-slate-900/50 border-t border-slate-700 flex justify-between items-center">
                            <div className="flex items-center gap-4 text-slate-500 text-xs font-black uppercase tracking-widest">
                                <span>Slide {currentSlideIndex + 1} of {slides.length}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 disabled:opacity-30"
                                    disabled={currentSlideIndex === 0}
                                    onClick={() => setCurrentSlideIndex(prev => prev - 1)}
                                >
                                    <ChevronLeft size={20} />
                                </button>
                                <button
                                    className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 disabled:opacity-30"
                                    disabled={currentSlideIndex === slides.length - 1}
                                    onClick={() => setCurrentSlideIndex(prev => prev + 1)}
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="bg-slate-800 border border-slate-700 p-6 rounded-3xl">
                            <div className="flex items-center gap-2 mb-4 text-indigo-400">
                                <Target size={18} />
                                <h4 className="text-sm font-black uppercase tracking-widest">Link to Indicator</h4>
                            </div>
                            <select
                                value={indicatorId || ''}
                                onChange={(e) => setIndicatorId(e.target.value ? parseInt(e.target.value) : null)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            >
                                <option value="">Select Indicator (Optional)</option>
                                {indicators.map(ind => (
                                    <option key={ind.id} value={ind.id}>{ind.code}: {ind.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="bg-slate-800 border border-slate-700 p-6 rounded-3xl">
                            <div className="flex items-center gap-2 mb-4 text-emerald-400">
                                <BookOpen size={18} />
                                <h4 className="text-sm font-black uppercase tracking-widest">Link to Standard</h4>
                            </div>
                            <select
                                value={contentStandardId || ''}
                                onChange={(e) => setContentStandardId(e.target.value ? parseInt(e.target.value) : null)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            >
                                <option value="">Select Content Standard (Optional)</option>
                                {standards.map(std => (
                                    <option key={std.id} value={std.id}>{std.code}: {std.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </main>
            </div>

            {showQuestionSelector && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-800 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
                            <h3 className="text-xl font-black text-slate-50">Select Questions to Link</h3>
                            <button
                                onClick={handleCloseQuestionSelector}
                                className="p-2 hover:bg-slate-700 rounded-lg text-slate-400"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-4 border-b border-slate-700">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search questions..."
                                    value={searchQuestions}
                                    onChange={(e) => setSearchQuestions(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-200"
                                />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4">
                            {filteredQuestions.length > 0 ? (
                                <div className="space-y-3">
                                    {filteredQuestions.map(question => (
                                        <div
                                            key={question.id}
                                            className={"p-4 rounded-xl border transition-all cursor-pointer " + (
                                                linkedQuestionIds.includes(question.id)
                                                    ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400'
                                                    : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-slate-500'
                                            )}
                                            onClick={() => handleQuestionSelect(question.id)}
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className={"mt-1 w-5 h-5 rounded border flex items-center justify-center " + (
                                                    linkedQuestionIds.includes(question.id)
                                                        ? 'bg-indigo-500 border-indigo-500 text-white'
                                                        : 'border-slate-600'
                                                )}>
                                                    {linkedQuestionIds.includes(question.id) && <Check size={14} />}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-medium text-slate-200 mb-2">{question.text}</p>
                                                    <div className="flex gap-2 text-xs text-slate-500">
                                                        <span className="bg-slate-700 px-2 py-1 rounded">{question.qtype}</span>
                                                        <span className="bg-slate-700 px-2 py-1 rounded">{question.difficulty || 'easy'}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10 text-slate-500">
                                    <p>No questions found matching your search.</p>
                                </div>
                            )}
                        </div>

                        <div className="p-6 border-t border-slate-700 flex justify-end">
                            <button
                                onClick={handleCloseQuestionSelector}
                                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl font-bold transition-all"
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudyNotesBuilder;`;

fs.writeFileSync(path.resolve(__dirname, 'src/components/notes/StudyNotesBuilder.jsx'), content, 'utf8');
console.log('File written successfully');
const path = require('path');

const content = `import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import {
    Layout, Plus, Save, Trash2, ChevronLeft, ChevronRight,
    Image as ImageIcon, Type, LayoutTemplate, Settings,
    PlusCircle, X, Check, Target, BookOpen, Search, XCircle
} from 'lucide-react';
import {
    createStudyNote, getStudyNote, createSlide, updateStudyNote,
    updateSlide, deleteSlide, getSlidesByNote,
    getIndicators, getContentStandards, getQuestions
} from '../../api';

const StudyNotesBuilder = ({ noteId, onClose }) => {
    const [title, setTitle] = useState('');
    const [indicatorId, setIndicatorId] = useState(null);
    const [contentStandardId, setContentStandardId] = useState(null);
    const [slides, setSlides] = useState([{
        id: 'temp-' + Date.now(),
        content: '',
        image_path: null,
        position: 0,
        is_flashcard: false,
        flashcard_answer: null,
        linked_questions: null,
    }]);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [isSaving, setIsSaving] = useState(false);
    const [indicators, setIndicators] = useState([]);
    const [standards, setStandards] = useState([]);
    const [showPreview, setShowPreview] = useState(false);
    const [showQuestionSelector, setShowQuestionSelector] = useState(false);
    const [questions, setQuestions] = useState([]);
    const [searchQuestions, setSearchQuestions] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [ind, std] = await Promise.all([
                    getIndicators(),
                    getContentStandards()
                ]);
                setIndicators(ind);
                setStandards(std);

                if (noteId) {
                    const note = await getStudyNote(noteId);
                    setTitle(note.title);
                    setIndicatorId(note.indicator_id);
                    setContentStandardId(note.content_standard_id);

                    const slidesData = await getSlidesByNote(noteId);
                    if (slidesData && slidesData.length > 0) {
                        setSlides(slidesData.map(s => ({
                            ...s,
                            id: s.id,
                            is_flashcard: s.is_flashcard || false,
                            flashcard_answer: s.flashcard_answer || null,
                            linked_questions: s.linked_questions || null,
                        })));
                    }
                }
            } catch (err) {
                console.error('Error fetching study note data:', err);
            }
        };
        fetchData();
    }, [noteId]);

    const addSlide = () => {
        const newSlide = {
            id: 'temp-' + Date.now(),
            content: '',
            image_path: null,
            position: slides.length,
            is_flashcard: false,
            flashcard_answer: null,
            linked_questions: null,
        };
        setSlides([...slides, newSlide]);
        setCurrentSlideIndex(slides.length);
    };

    const updateCurrentSlide = (updates) => {
        const updatedSlides = [...slides];
        updatedSlides[currentSlideIndex] = { ...updatedSlides[currentSlideIndex], ...updates };
        setSlides(updatedSlides);
    };

    const removeSlide = (index) => {
        if (slides.length <= 1) return;
        const updatedSlides = slides.filter((_, i) => i !== index);
        setSlides(updatedSlides);
        if (currentSlideIndex >= updatedSlides.length) {
            setCurrentSlideIndex(updatedSlides.length - 1);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            let currentNoteId = noteId;
            if (!currentNoteId) {
                currentNoteId = await createStudyNote({
                    title,
                    indicator_id: indicatorId,
                    content_standard_id: contentStandardId
                });
            } else {
                await updateStudyNote(currentNoteId, {
                    title,
                    indicator_id: indicatorId,
                    content_standard_id: contentStandardId
                });
            }

            for (let i = 0; i < slides.length; i++) {
                const slide = slides[i];
                const slideData = {
                    note_id: currentNoteId,
                    content: slide.content,
                    image_path: slide.image_path,
                    position: i,
                    is_flashcard: slide.is_flashcard,
                    flashcard_answer: slide.flashcard_answer,
                    linked_questions: slide.linked_questions,
                };

                if (slide.id.toString().startsWith('temp-')) {
                    await createSlide(slideData);
                } else {
                    await updateSlide(slide.id, slideData);
                }
            }
            setIsSaving(false);
            onClose();
        } catch (err) {
            console.error('Error saving study note:', err);
            setIsSaving(false);
        }
    };

    const handleOpenQuestionSelector = async () => {
        try {
            const allQuestions = await getQuestions();
            setQuestions(allQuestions);
            setShowQuestionSelector(true);
        } catch (err) {
            console.error('Error fetching questions:', err);
        }
    };

    const handleCloseQuestionSelector = () => {
        setShowQuestionSelector(false);
        setSearchQuestions('');
    };

    const handleQuestionSelect = (questionId) => {
        const currentSlide = slides[currentSlideIndex];
        let linkedQuestions = currentSlide.linked_questions 
            ? JSON.parse(currentSlide.linked_questions) 
            : [];
        
        if (linkedQuestions.includes(questionId)) {
            linkedQuestions = linkedQuestions.filter(id => id !== questionId);
        } else {
            linkedQuestions.push(questionId);
        }

        updateCurrentSlide({ linked_questions: JSON.stringify(linkedQuestions) });
    };

    const handleRemoveLinkedQuestion = (questionId) => {
        const currentSlide = slides[currentSlideIndex];
        const linkedQuestions = currentSlide.linked_questions 
            ? JSON.parse(currentSlide.linked_questions) 
            : [];
        
        const updatedLinkedQuestions = linkedQuestions.filter(id => id !== questionId);
        updateCurrentSlide({ linked_questions: JSON.stringify(updatedLinkedQuestions) });
    };

    const getCurrentSlideLinkedQuestions = () => {
        const currentSlide = slides[currentSlideIndex];
        return currentSlide.linked_questions 
            ? JSON.parse(currentSlide.linked_questions) 
            : [];
    };

    const filteredQuestions = questions.filter(question =>
        question.text.toLowerCase().includes(searchQuestions.toLowerCase())
    );

    const currentSlide = slides[currentSlideIndex];
    const linkedQuestionIds = getCurrentSlideLinkedQuestions();
    const linkedQuestions = questions.filter(q => linkedQuestionIds.includes(q.id));

    return (
        <div className="bg-slate-900 min-h-screen flex flex-col">
            <header className="bg-slate-800 border-b border-slate-700 h-16 flex items-center justify-between px-6 sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-lg text-slate-400">
                        <X size={20} />
                    </button>
                    <div className="h-6 w-px bg-slate-700 mx-2"></div>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Untitled Study Note"
                        className="bg-transparent text-slate-50 font-bold text-lg focus:outline-none placeholder:text-slate-600 w-64"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowPreview(!showPreview)}
                        className={"flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all " + (showPreview ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600')}
                    >
                        {showPreview ? <Layout /> : <Type />} {showPreview ? 'Editor' : 'Preview'}
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50"
                    >
                        {isSaving ? 'Saving...' : <><Save size={18} /> Save Note</>}
                    </button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                <aside className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
                    <div className="p-4 border-b border-slate-700">
                        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Slides</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {slides.map((slide, index) => (
                            <button
                                key={slide.id}
                                onClick={() => setCurrentSlideIndex(index)}
                                className={"w-full text-left p-3 rounded-xl border transition-all relative group " + (currentSlideIndex === index
                                    ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 shadow-md'
                                    : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-slate-500'
                                    )}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] font-black">{index + 1}</span>
                                    <div className="flex-1 truncate text-xs font-medium">
                                        {slide.content?.substring(0, 20) || 'Empty Slide'}
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeSlide(index);
                                    }}
                                    className="absolute -top-1 -right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                >
                                    <Trash2 size={10} />
                                </button>
                            </button>
                        ))}
                        <button
                            onClick={addSlide}
                            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300 transition-all font-bold text-xs"
                        >
                            <Plus size={16} /> Add Slide
                        </button>
                    </div>
                </aside>

                <main className="flex-1 bg-slate-900 p-8 overflow-y-auto flex flex-col items-center">
                    <div className="w-full max-w-4xl bg-slate-800 border border-slate-700 rounded-[2.5rem] shadow-2xl relative flex flex-col min-h-[500px] overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-emerald-500"></div>

                        <div className="p-12 flex-1 flex flex-col">
                            {showPreview ? (
                                <div className="prose prose-invert max-w-none text-slate-100">
                                    <ReactMarkdown>{currentSlide.content}</ReactMarkdown>
                                </div>
                            ) : (
                                <textarea
                                    value={currentSlide.content}
                                    onChange={(e) => updateCurrentSlide({ content: e.target.value })}
                                    placeholder="Start typing your slide content here..."
                                    className="flex-1 bg-transparent text-slate-100 text-2xl font-medium leading-relaxed resize-none focus:outline-none placeholder:text-slate-700"
                                />
                            )}
                        </div>

                        <div className="p-12 border-t border-slate-700 bg-slate-900/50">
                            <h4 className="text-sm font-black uppercase tracking-widest text-slate-500 mb-4">Slide Settings</h4>
                            <div className="flex items-center gap-4 mb-4">
                                <input
                                    type="checkbox"
                                    id="isFlashcard"
                                    checked={currentSlide.is_flashcard || false}
                                    onChange={(e) => updateCurrentSlide({ is_flashcard: e.target.checked })}
                                    className="h-5 w-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                                />
                                <label htmlFor="isFlashcard" className="text-slate-300 text-sm">
                                    Mark as Flashcard
                                </label>
                            </div>

                            {currentSlide.is_flashcard && (
                                <div className="mb-4">
                                    <label htmlFor="flashcardAnswer" className="block text-slate-400 text-sm font-medium mb-2">Flashcard Answer:</label>
                                    <textarea
                                        id="flashcardAnswer"
                                        value={currentSlide.flashcard_answer || ''}
                                        onChange={(e) => updateCurrentSlide({ flashcard_answer: e.target.value })}
                                        placeholder="Enter the answer for this flashcard..."
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-y"
                                        rows="3"
                                    />
                                </div>
                            )}

                            <div className="mb-4">
                                <button 
                                    onClick={handleOpenQuestionSelector}
                                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
                                >
                                    <PlusCircle size={18} /> Link Questions
                                </button>
                                
                                {linkedQuestions.length > 0 && (
                                    <div className="mt-4 space-y-2">
                                        <h5 className="text-slate-400 text-sm font-medium">Linked Questions:</h5>
                                        {linkedQuestions.map(question => (
                                            <div 
                                                key={question.id} 
                                                className="flex items-center justify-between bg-slate-700 rounded-lg px-3 py-2 text-sm"
                                            >
                                                <span className="text-slate-200 truncate flex-1">{question.text}</span>
                                                <button
                                                    onClick={() => handleRemoveLinkedQuestion(question.id)}
                                                    className="ml-2 text-red-400 hover:text-red-300 transition-colors"
                                                >
                                                    <XCircle size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="px-12 py-6 bg-slate-900/50 border-t border-slate-700 flex justify-between items-center">
                            <div className="flex items-center gap-4 text-slate-500 text-xs font-black uppercase tracking-widest">
                                <span>Slide {currentSlideIndex + 1} of {slides.length}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 disabled:opacity-30"
                                    disabled={currentSlideIndex === 0}
                                    onClick={() => setCurrentSlideIndex(prev => prev - 1)}
                                >
                                    <ChevronLeft size={20} />
                                </button>
                                <button
                                    className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 disabled:opacity-30"
                                    disabled={currentSlideIndex === slides.length - 1}
                                    onClick={() => setCurrentSlideIndex(prev => prev + 1)}
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="bg-slate-800 border border-slate-700 p-6 rounded-3xl">
                            <div className="flex items-center gap-2 mb-4 text-indigo-400">
                                <Target size={18} />
                                <h4 className="text-sm font-black uppercase tracking-widest">Link to Indicator</h4>
                            </div>
                            <select
                                value={indicatorId || ''}
                                onChange={(e) => setIndicatorId(e.target.value ? parseInt(e.target.value) : null)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            >
                                <option value="">Select Indicator (Optional)</option>
                                {indicators.map(ind => (
                                    <option key={ind.id} value={ind.id}>{ind.code}: {ind.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="bg-slate-800 border border-slate-700 p-6 rounded-3xl">
                            <div className="flex items-center gap-2 mb-4 text-emerald-400">
                                <BookOpen size={18} />
                                <h4 className="text-sm font-black uppercase tracking-widest">Link to Standard</h4>
                            </div>
                            <select
                                value={contentStandardId || ''}
                                onChange={(e) => setContentStandardId(e.target.value ? parseInt(e.target.value) : null)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            >
                                <option value="">Select Content Standard (Optional)</option>
                                {standards.map(std => (
                                    <option key={std.id} value={std.id}>{std.code}: {std.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </main>
            </div>

            {showQuestionSelector && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-800 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
                            <h3 className="text-xl font-black text-slate-50">Select Questions to Link</h3>
                            <button
                                onClick={handleCloseQuestionSelector}
                                className="p-2 hover:bg-slate-700 rounded-lg text-slate-400"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-4 border-b border-slate-700">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search questions..."
                                    value={searchQuestions}
                                    onChange={(e) => setSearchQuestions(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-200"
                                />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4">
                            {filteredQuestions.length > 0 ? (
                                <div className="space-y-3">
                                    {filteredQuestions.map(question => (
                                        <div
                                            key={question.id}
                                            className={"p-4 rounded-xl border transition-all cursor-pointer " + (
                                                linkedQuestionIds.includes(question.id)
                                                    ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400'
                                                    : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-slate-500'
                                            )}
                                            onClick={() => handleQuestionSelect(question.id)}
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className={"mt-1 w-5 h-5 rounded border flex items-center justify-center " + (
                                                    linkedQuestionIds.includes(question.id)
                                                        ? 'bg-indigo-500 border-indigo-500 text-white'
                                                        : 'border-slate-600'
                                                )}>
                                                    {linkedQuestionIds.includes(question.id) && <Check size={14} />}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-medium text-slate-200 mb-2">{question.text}</p>
                                                    <div className="flex gap-2 text-xs text-slate-500">
                                                        <span className="bg-slate-700 px-2 py-1 rounded">{question.qtype}</span>
                                                        <span className="bg-slate-700 px-2 py-1 rounded">{question.difficulty || 'easy'}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10 text-slate-500">
                                    <p>No questions found matching your search.</p>
                                </div>
                            )}
                        </div>

                        <div className="p-6 border-t border-slate-700 flex justify-end">
                            <button
                                onClick={handleCloseQuestionSelector}
                                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl font-bold transition-all"
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudyNotesBuilder;`;

fs.writeFileSync(path.resolve(__dirname, 'src/components/notes/StudyNotesBuilder.jsx'), content, 'utf8');
console.log('File written successfully');


const content = `import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import {
    Layout, Plus, Save, Trash2, ChevronLeft, ChevronRight,
    Image as ImageIcon, Type, LayoutTemplate, Settings,
    PlusCircle, X, Check, Target, BookOpen, Search, XCircle
} from 'lucide-react';
import {
    createStudyNote, getStudyNote, createSlide, updateStudyNote,
    updateSlide, deleteSlide, getSlidesByNote,
    getIndicators, getContentStandards, getQuestions
} from '../../api';

const StudyNotesBuilder = ({ noteId, onClose }) => {
    const [title, setTitle] = useState('');
    const [indicatorId, setIndicatorId] = useState(null);
    const [contentStandardId, setContentStandardId] = useState(null);
    const [slides, setSlides] = useState([{
        id: 'temp-' + Date.now(),
        content: '',
        image_path: null,
        position: 0,
        is_flashcard: false,
        flashcard_answer: null,
        linked_questions: null,
    }]);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [isSaving, setIsSaving] = useState(false);
    const [indicators, setIndicators] = useState([]);
    const [standards, setStandards] = useState([]);
    const [showPreview, setShowPreview] = useState(false);
    const [showQuestionSelector, setShowQuestionSelector] = useState(false);
    const [questions, setQuestions] = useState([]);
    const [searchQuestions, setSearchQuestions] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [ind, std] = await Promise.all([
                    getIndicators(),
                    getContentStandards()
                ]);
                setIndicators(ind);
                setStandards(std);

                if (noteId) {
                    const note = await getStudyNote(noteId);
                    setTitle(note.title);
                    setIndicatorId(note.indicator_id);
                    setContentStandardId(note.content_standard_id);

                    const slidesData = await getSlidesByNote(noteId);
                    if (slidesData && slidesData.length > 0) {
                        setSlides(slidesData.map(s => ({
                            ...s,
                            id: s.id,
                            is_flashcard: s.is_flashcard || false,
                            flashcard_answer: s.flashcard_answer || null,
                            linked_questions: s.linked_questions || null,
                        })));
                    }
                }
            } catch (err) {
                console.error('Error fetching study note data:', err);
            }
        };
        fetchData();
    }, [noteId]);

    const addSlide = () => {
        const newSlide = {
            id: 'temp-' + Date.now(),
            content: '',
            image_path: null,
            position: slides.length,
            is_flashcard: false,
            flashcard_answer: null,
            linked_questions: null,
        };
        setSlides([...slides, newSlide]);
        setCurrentSlideIndex(slides.length);
    };

    const updateCurrentSlide = (updates) => {
        const updatedSlides = [...slides];
        updatedSlides[currentSlideIndex] = { ...updatedSlides[currentSlideIndex], ...updates };
        setSlides(updatedSlides);
    };

    const removeSlide = (index) => {
        if (slides.length <= 1) return;
        const updatedSlides = slides.filter((_, i) => i !== index);
        setSlides(updatedSlides);
        if (currentSlideIndex >= updatedSlides.length) {
            setCurrentSlideIndex(updatedSlides.length - 1);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            let currentNoteId = noteId;
            if (!currentNoteId) {
                currentNoteId = await createStudyNote({
                    title,
                    indicator_id: indicatorId,
                    content_standard_id: contentStandardId
                });
            } else {
                await updateStudyNote(currentNoteId, {
                    title,
                    indicator_id: indicatorId,
                    content_standard_id: contentStandardId
                });
            }

            for (let i = 0; i < slides.length; i++) {
                const slide = slides[i];
                const slideData = {
                    note_id: currentNoteId,
                    content: slide.content,
                    image_path: slide.image_path,
                    position: i,
                    is_flashcard: slide.is_flashcard,
                    flashcard_answer: slide.flashcard_answer,
                    linked_questions: slide.linked_questions,
                };

                if (slide.id.toString().startsWith('temp-')) {
                    await createSlide(slideData);
                } else {
                    await updateSlide(slide.id, slideData);
                }
            }
            setIsSaving(false);
            onClose();
        } catch (err) {
            console.error('Error saving study note:', err);
            setIsSaving(false);
        }
    };

    const handleOpenQuestionSelector = async () => {
        try {
            const allQuestions = await getQuestions();
            setQuestions(allQuestions);
            setShowQuestionSelector(true);
        } catch (err) {
            console.error('Error fetching questions:', err);
        }
    };

    const handleCloseQuestionSelector = () => {
        setShowQuestionSelector(false);
        setSearchQuestions('');
    };

    const handleQuestionSelect = (questionId) => {
        const currentSlide = slides[currentSlideIndex];
        let linkedQuestions = currentSlide.linked_questions 
            ? JSON.parse(currentSlide.linked_questions) 
            : [];
        
        if (linkedQuestions.includes(questionId)) {
            linkedQuestions = linkedQuestions.filter(id => id !== questionId);
        } else {
            linkedQuestions.push(questionId);
        }

        updateCurrentSlide({ linked_questions: JSON.stringify(linkedQuestions) });
    };

    const handleRemoveLinkedQuestion = (questionId) => {
        const currentSlide = slides[currentSlideIndex];
        const linkedQuestions = currentSlide.linked_questions 
            ? JSON.parse(currentSlide.linked_questions) 
            : [];
        
        const updatedLinkedQuestions = linkedQuestions.filter(id => id !== questionId);
        updateCurrentSlide({ linked_questions: JSON.stringify(updatedLinkedQuestions) });
    };

    const getCurrentSlideLinkedQuestions = () => {
        const currentSlide = slides[currentSlideIndex];
        return currentSlide.linked_questions 
            ? JSON.parse(currentSlide.linked_questions) 
            : [];
    };

    const filteredQuestions = questions.filter(question =>
        question.text.toLowerCase().includes(searchQuestions.toLowerCase())
    );

    const currentSlide = slides[currentSlideIndex];
    const linkedQuestionIds = getCurrentSlideLinkedQuestions();
    const linkedQuestions = questions.filter(q => linkedQuestionIds.includes(q.id));

    return (
        <div className="bg-slate-900 min-h-screen flex flex-col">
            <header className="bg-slate-800 border-b border-slate-700 h-16 flex items-center justify-between px-6 sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-lg text-slate-400">
                        <X size={20} />
                    </button>
                    <div className="h-6 w-px bg-slate-700 mx-2"></div>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Untitled Study Note"
                        className="bg-transparent text-slate-50 font-bold text-lg focus:outline-none placeholder:text-slate-600 w-64"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowPreview(!showPreview)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${showPreview ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
                    >
                        {showPreview ? <Layout /> : <Type />} {showPreview ? 'Editor' : 'Preview'}
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50"
                    >
                        {isSaving ? 'Saving...' : <><Save size={18} /> Save Note</>}
                    </button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                <aside className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
                    <div className="p-4 border-b border-slate-700">
                        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Slides</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {slides.map((slide, index) => (
                            <button
                                key={slide.id}
                                onClick={() => setCurrentSlideIndex(index)}
                                className={`w-full text-left p-3 rounded-xl border transition-all relative group ${currentSlideIndex === index
                                    ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 shadow-md'
                                    : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-slate-500'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] font-black">{index + 1}</span>
                                    <div className="flex-1 truncate text-xs font-medium">
                                        {slide.content?.substring(0, 20) || 'Empty Slide'}
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeSlide(index);
                                    }}
                                    className="absolute -top-1 -right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                >
                                    <Trash2 size={10} />
                                </button>
                            </button>
                        ))}
                        <button
                            onClick={addSlide}
                            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300 transition-all font-bold text-xs"
                        >
                            <Plus size={16} /> Add Slide
                        </button>
                    </div>
                </aside>

                <main className="flex-1 bg-slate-900 p-8 overflow-y-auto flex flex-col items-center">
                    <div className="w-full max-w-4xl bg-slate-800 border border-slate-700 rounded-[2.5rem] shadow-2xl relative flex flex-col min-h-[500px] overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-emerald-500"></div>

                        <div className="p-12 flex-1 flex flex-col">
                            {showPreview ? (
                                <div className="prose prose-invert max-w-none text-slate-100">
                                    <ReactMarkdown>{currentSlide.content}</ReactMarkdown>
                                </div>
                            ) : (
                                <textarea
                                    value={currentSlide.content}
                                    onChange={(e) => updateCurrentSlide({ content: e.target.value })}
                                    placeholder="Start typing your slide content here..."
                                    className="flex-1 bg-transparent text-slate-100 text-2xl font-medium leading-relaxed resize-none focus:outline-none placeholder:text-slate-700"
                                />
                            )}
                        </div>

                        <div className="p-12 border-t border-slate-700 bg-slate-900/50">
                            <h4 className="text-sm font-black uppercase tracking-widest text-slate-500 mb-4">Slide Settings</h4>
                            <div className="flex items-center gap-4 mb-4">
                                <input
                                    type="checkbox"
                                    id="isFlashcard"
                                    checked={currentSlide.is_flashcard || false}
                                    onChange={(e) => updateCurrentSlide({ is_flashcard: e.target.checked })}
                                    className="h-5 w-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                                />
                                <label htmlFor="isFlashcard" className="text-slate-300 text-sm">
                                    Mark as Flashcard
                                </label>
                            </div>

                            {currentSlide.is_flashcard && (
                                <div className="mb-4">
                                    <label htmlFor="flashcardAnswer" className="block text-slate-400 text-sm font-medium mb-2">Flashcard Answer:</label>
                                    <textarea
                                        id="flashcardAnswer"
                                        value={currentSlide.flashcard_answer || ''}
                                        onChange={(e) => updateCurrentSlide({ flashcard_answer: e.target.value })}
                                        placeholder="Enter the answer for this flashcard..."
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-y"
                                        rows="3"
                                    />
                                </div>
                            )}

                            <div className="mb-4">
                                <button 
                                    onClick={handleOpenQuestionSelector}
                                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
                                >
                                    <PlusCircle size={18} /> Link Questions
                                </button>
                                
                                {linkedQuestions.length > 0 && (
                                    <div className="mt-4 space-y-2">
                                        <h5 className="text-slate-400 text-sm font-medium">Linked Questions:</h5>
                                        {linkedQuestions.map(question => (
                                            <div 
                                                key={question.id} 
                                                className="flex items-center justify-between bg-slate-700 rounded-lg px-3 py-2 text-sm"
                                            >
                                                <span className="text-slate-200 truncate flex-1">{question.text}</span>
                                                <button
                                                    onClick={() => handleRemoveLinkedQuestion(question.id)}
                                                    className="ml-2 text-red-400 hover:text-red-300 transition-colors"
                                                >
                                                    <XCircle size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="px-12 py-6 bg-slate-900/50 border-t border-slate-700 flex justify-between items-center">
                            <div className="flex items-center gap-4 text-slate-500 text-xs font-black uppercase tracking-widest">
                                <span>Slide {currentSlideIndex + 1} of {slides.length}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 disabled:opacity-30"
                                    disabled={currentSlideIndex === 0}
                                    onClick={() => setCurrentSlideIndex(prev => prev - 1)}
                                >
                                    <ChevronLeft size={20} />
                                </button>
                                <button
                                    className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 disabled:opacity-30"
                                    disabled={currentSlideIndex === slides.length - 1}
                                    onClick={() => setCurrentSlideIndex(prev => prev + 1)}
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="bg-slate-800 border border-slate-700 p-6 rounded-3xl">
                            <div className="flex items-center gap-2 mb-4 text-indigo-400">
                                <Target size={18} />
                                <h4 className="text-sm font-black uppercase tracking-widest">Link to Indicator</h4>
                            </div>
                            <select
                                value={indicatorId || ''}
                                onChange={(e) => setIndicatorId(e.target.value ? parseInt(e.target.value) : null)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            >
                                <option value="">Select Indicator (Optional)</option>
                                {indicators.map(ind => (
                                    <option key={ind.id} value={ind.id}>{ind.code}: {ind.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="bg-slate-800 border border-slate-700 p-6 rounded-3xl">
                            <div className="flex items-center gap-2 mb-4 text-emerald-400">
                                <BookOpen size={18} />
                                <h4 className="text-sm font-black uppercase tracking-widest">Link to Standard</h4>
                            </div>
                            <select
                                value={contentStandardId || ''}
                                onChange={(e) => setContentStandardId(e.target.value ? parseInt(e.target.value) : null)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            >
                                <option value="">Select Content Standard (Optional)</option>
                                {standards.map(std => (
                                    <option key={std.id} value={std.id}>{std.code}: {std.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </main>
            </div>

            {showQuestionSelector && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-800 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
                            <h3 className="text-xl font-black text-slate-50">Select Questions to Link</h3>
                            <button
                                onClick={handleCloseQuestionSelector}
                                className="p-2 hover:bg-slate-700 rounded-lg text-slate-400"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-4 border-b border-slate-700">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search questions..."
                                    value={searchQuestions}
                                    onChange={(e) => setSearchQuestions(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-200"
                                />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4">
                            {filteredQuestions.length > 0 ? (
                                <div className="space-y-3">
                                    {filteredQuestions.map(question => (
                                        <div
                                            key={question.id}
                                            className={`p-4 rounded-xl border transition-all cursor-pointer ${
                                                linkedQuestionIds.includes(question.id)
                                                    ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400'
                                                    : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-slate-500'
                                            }`}
                                            onClick={() => handleQuestionSelect(question.id)}
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className={`mt-1 w-5 h-5 rounded border flex items-center justify-center ${
                                                    linkedQuestionIds.includes(question.id)
                                                        ? 'bg-indigo-500 border-indigo-500 text-white'
                                                        : 'border-slate-600'
                                                }`}>
                                                    {linkedQuestionIds.includes(question.id) && <Check size={14} />}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-medium text-slate-200 mb-2">{question.text}</p>
                                                    <div className="flex gap-2 text-xs text-slate-500">
                                                        <span className="bg-slate-700 px-2 py-1 rounded">{question.qtype}</span>
                                                        <span className="bg-slate-700 px-2 py-1 rounded">{question.difficulty || 'easy'}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10 text-slate-500">
                                    <p>No questions found matching your search.</p>
                                </div>
                            )}
                        </div>

                        <div className="p-6 border-t border-slate-700 flex justify-end">
                            <button
                                onClick={handleCloseQuestionSelector}
                                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl font-bold transition-all"
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudyNotesBuilder;`;

fs.writeFileSync(path.resolve(__dirname, 'src/components/notes/StudyNotesBuilder.jsx'), content, 'utf8');
console.log('File written successfully');

