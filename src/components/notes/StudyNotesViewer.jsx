import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { ChevronLeft, ChevronRight, X, Maximize, Minimize } from 'lucide-react';
import { getStudyNote, getSlidesByNote } from '../../api';

const StudyNotesViewer = ({ noteId, onClose }) => {
    const [note, setNote] = useState(null);
    const [slides, setSlides] = useState([]);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [isFlashcardFlipped, setIsFlashcardFlipped] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const fetchNoteData = async () => {
            if (!noteId) return;
            try {
                const fetchedNote = await getStudyNote(noteId);
                setNote(fetchedNote);

                const fetchedSlides = await getSlidesByNote(noteId);
                setSlides(fetchedSlides);
            } catch (err) {
                console.error('Error fetching study note for viewer:', err);
            }
        };
        fetchNoteData();
    }, [noteId]);

    const currentSlide = slides[currentSlideIndex];

    const goToNextSlide = () => {
        setIsFlashcardFlipped(false);
        setCurrentSlideIndex(prev => Math.min(prev + 1, slides.length - 1));
    };

    const goToPreviousSlide = () => {
        setIsFlashcardFlipped(false);
        setCurrentSlideIndex(prev => Math.max(prev - 1, 0));
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().then(() => {
                setIsFullscreen(true);
            });
        } else {
            document.exitFullscreen().then(() => {
                setIsFullscreen(false);
            });
        }
    };

    return (
        <div className={`flex flex-col bg-slate-900 ${isFullscreen ? 'fixed inset-0 z-50' : 'min-h-screen'}`}>
            {/* Header */}
            <header className="bg-slate-800 border-b border-slate-700 h-16 flex items-center justify-between px-6 sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-lg text-slate-400">
                        <X size={20} />
                    </button>
                    <div className="h-6 w-px bg-slate-700 mx-2"></div>
                    <h1 className="text-slate-50 font-bold text-lg">{note?.title || 'Study Note'}</h1>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleFullscreen}
                        className="p-2 hover:bg-slate-700 rounded-lg text-slate-400"
                        title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                    >
                        {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center p-8 overflow-auto">
                <div className="w-full max-w-4xl bg-slate-800 border border-slate-700 rounded-[2.5rem] shadow-2xl relative flex flex-col min-h-[500px] overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-emerald-500"></div>

                    {currentSlide ? (
                        <div className="flex-1 flex flex-col p-12">
                            {/* Slide Content / Flashcard Front */}
                            {!currentSlide.is_flashcard || !isFlashcardFlipped ? (
                                <div className="flex-1 text-slate-100 text-2xl font-medium leading-relaxed prose prose-invert max-w-none">
                                    <ReactMarkdown>{currentSlide.content}</ReactMarkdown>
                                </div>
                            ) : (
                                <div className="flex-1 flex items-center justify-center text-slate-100 text-3xl font-bold text-center">
                                    {currentSlide.flashcard_answer || 'No answer provided'}
                                </div>
                            )}

                            {currentSlide.is_flashcard && (
                                <button
                                    onClick={() => setIsFlashcardFlipped(!isFlashcardFlipped)}
                                    className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl self-center"
                                >
                                    {isFlashcardFlipped ? 'Show Question' : 'Flip Card'}
                                </button>
                            )}

                            {/* Linked Questions (Placeholder) */}
                            {currentSlide.linked_questions && (
                                <div className="mt-8 pt-6 border-t border-slate-700">
                                    <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-4">Linked Practice Questions</h3>
                                    <p className="text-slate-500">
                                        Questions will be displayed here. (Raw: {currentSlide.linked_questions})
                                    </p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-slate-500 text-lg">
                            No slides to display.
                        </div>
                    )}

                    {/* Navigation */}
                    <div className="px-12 py-6 bg-slate-900/50 border-t border-slate-700 flex justify-between items-center">
                        <div className="text-slate-500 text-xs font-black uppercase tracking-widest">
                            Slide {currentSlideIndex + 1} of {slides.length}
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 disabled:opacity-30"
                                disabled={currentSlideIndex === 0}
                                onClick={goToPreviousSlide}
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button
                                className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 disabled:opacity-30"
                                disabled={currentSlideIndex === slides.length - 1}
                                onClick={goToNextSlide}
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default StudyNotesViewer;
