import React from 'react';
import { FileText, Clock, Award, ListChecks, GripVertical } from 'lucide-react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const SortableQuestionItem = ({ question, index }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: question.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : 1,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`bg-slate-900 rounded p-4 border ${isDragging ? 'border-indigo-500 shadow-lg shadow-indigo-500/20' : 'border-slate-700'} mb-3`}
        >
            <div className="flex items-start gap-3">
                <div
                    {...attributes}
                    {...listeners}
                    className="flex-shrink-0 cursor-grab active:cursor-grabbing p-1 text-slate-500 hover:text-slate-300 transition-colors"
                >
                    <GripVertical size={20} />
                </div>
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
                    <p className="text-slate-200">{question.text}</p>
                    {question.image_path && (
                        <div className="mt-2">
                            <img
                                src={question.image_path}
                                alt=""
                                className="max-w-full h-auto max-h-32 rounded border border-slate-700"
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const ExamPreview = ({ examData, questions, onQuestionsChange }) => {
    const totalMarks = questions.reduce((sum, q) => sum + (q.marks || 0), 0);
    const mcqCount = questions.filter(q => q.qtype === 'mcq').length;
    const essayCount = questions.filter(q => q.qtype === 'essay').length;

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            const oldIndex = questions.findIndex((q) => q.id === active.id);
            const newIndex = questions.findIndex((q) => q.id === over.id);

            const newQuestions = arrayMove(questions, oldIndex, newIndex);
            onQuestionsChange(newQuestions);
        }
    };

    return (
        <div className="space-y-6">
            {/* Exam Summary Card */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-slate-200 mb-4">Exam Summary</h2>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <p className="text-sm text-slate-400 mb-1">Title</p>
                        <p className="text-slate-200 font-medium">{examData.title || 'Untitled Exam'}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-400 mb-1">Duration</p>
                        <div className="flex items-center gap-2 text-slate-200">
                            <Clock size={16} />
                            <span>{examData.duration} minutes</span>
                        </div>
                    </div>
                </div>

                {examData.instructions && (
                    <div className="mb-6">
                        <p className="text-sm text-slate-400 mb-2">Instructions</p>
                        <div className="bg-slate-900 rounded p-3 text-sm text-slate-300 whitespace-pre-wrap">
                            {examData.instructions}
                        </div>
                    </div>
                )}

                {/* Statistics */}
                <div className="grid grid-cols-4 gap-4 p-4 bg-slate-900 rounded">
                    <div className="text-center">
                        <div className="flex items-center justify-center gap-2 text-indigo-400 mb-1">
                            <ListChecks size={18} />
                        </div>
                        <p className="text-2xl font-bold text-slate-200">{questions.length}</p>
                        <p className="text-xs text-slate-400">Total Questions</p>
                    </div>
                    <div className="text-center">
                        <div className="flex items-center justify-center gap-2 text-blue-400 mb-1">
                            <FileText size={18} />
                        </div>
                        <p className="text-2xl font-bold text-slate-200">{mcqCount}</p>
                        <p className="text-xs text-slate-400">MCQs</p>
                    </div>
                    <div className="text-center">
                        <div className="flex items-center justify-center gap-2 text-purple-400 mb-1">
                            <FileText size={18} />
                        </div>
                        <p className="text-2xl font-bold text-slate-200">{essayCount}</p>
                        <p className="text-xs text-slate-400">Essays</p>
                    </div>
                    <div className="text-center">
                        <div className="flex items-center justify-center gap-2 text-green-400 mb-1">
                            <Award size={18} />
                        </div>
                        <p className="text-2xl font-bold text-slate-200">{totalMarks}</p>
                        <p className="text-xs text-slate-400">Total Marks</p>
                    </div>
                </div>
            </div>

            {/* Questions List */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-slate-200">Selected Questions ({questions.length})</h2>
                    <p className="text-xs text-slate-400 italic">Drag the grip handle to reorder questions</p>
                </div>

                {questions.length === 0 ? (
                    <div className="text-center py-12 text-slate-400">
                        <FileText size={48} className="mx-auto mb-3 opacity-20" />
                        <p>No questions selected</p>
                        <p className="text-sm mt-2 opacity-60">Go back to select questions for this exam</p>
                    </div>
                ) : (
                    <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleDragEnd}
                    >
                        <SortableContext
                            items={questions.map(q => q.id)}
                            strategy={verticalListSortingStrategy}
                        >
                            <div className="space-y-1">
                                {questions.map((question, index) => {
                                    const showSectionHeader = index === 0 || questions[index - 1].qtype !== question.qtype;
                                    return (
                                        <React.Fragment key={question.id}>
                                            {showSectionHeader && (
                                                <div className="pt-4 pb-2 mb-2 border-b border-slate-700">
                                                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                                        <FileText size={14} />
                                                        Section: {question.qtype === 'mcq' ? 'Multiple Choice Questions' : 'Essay Questions'}
                                                    </h3>
                                                </div>
                                            )}
                                            <SortableQuestionItem
                                                question={question}
                                                index={index}
                                            />
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                        </SortableContext>
                    </DndContext>
                )}
            </div>

            {/* Warning if no questions */}
            {questions.length === 0 && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                    <p className="text-sm text-red-300">
                        <strong>Warning:</strong> You haven't selected any questions yet. Please go back to Step 2 to add questions to this exam.
                    </p>
                </div>
            )}
        </div>
    );
};

export default ExamPreview;
