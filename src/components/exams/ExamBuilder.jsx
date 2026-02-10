import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Save, X, CheckCircle } from 'lucide-react';
import ExamDetailsForm from './ExamDetailsForm';
import QuestionSelector from './QuestionSelector';
import ExamPreview from './ExamPreview';
import { createExamExtended, addQuestionsToExam } from '../../api';

const ExamBuilder = ({ examId = null, onClose }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [examData, setExamData] = useState({
        title: '',
        subjectId: '',
        duration: 60,
        totalMarks: null,
        instructions: '',
        status: 'draft',
        createdBy: 1
    });
    const [selectedQuestions, setSelectedQuestions] = useState([]);
    const [saving, setSaving] = useState(false);

    const steps = [
        { number: 1, name: 'Exam Details' },
        { number: 2, name: 'Select Questions' },
        { number: 3, name: 'Preview & Save' }
    ];

    const handleExamDataChange = (data) => {
        setExamData(prev => ({ ...prev, ...data }));
    };

    const handleQuestionsChange = (questions) => {
        setSelectedQuestions(questions);
    };

    const handleNext = () => {
        if (currentStep < 3) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleSave = async (publish = false) => {
        try {
            setSaving(true);

            const finalData = {
                ...examData,
                status: publish ? 'published' : 'draft'
            };

            // Create exam
            const newExamId = await createExamExtended(finalData);

            // Add questions to exam
            if (selectedQuestions.length > 0) {
                const questionIds = selectedQuestions.map(q => q.id);
                // The current API addQuestionsToExam uses bulk insert, 
                // but we should ensure positions are maintained if reordered.
                // For now, simple bulk add is fine as questions are added in order.
                await addQuestionsToExam(newExamId, questionIds);
            }

            alert(publish ? 'Exam published successfully!' : 'Exam saved as draft!');
            onClose();
        } catch (error) {
            console.error('Failed to save exam:', error);
            alert('Failed to save exam: ' + error.message);
        } finally {
            setSaving(false);
        }
    };

    const canProceed = () => {
        if (currentStep === 1) {
            return examData.title && examData.subjectId && examData.duration;
        }
        return true;
    };

    return (
        <div className="h-full flex flex-col bg-slate-900">
            {/* Header */}
            <div className="bg-slate-800 border-b border-slate-700 px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onClose}
                            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-700 rounded transition-colors"
                        >
                            <X size={20} />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold text-slate-50">
                                {examId ? 'Edit Exam' : 'Create New Exam'}
                            </h1>
                            <p className="text-sm text-slate-400">
                                Step {currentStep} of {steps.length}: {steps[currentStep - 1].name}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Progress Steps */}
            <div className="bg-slate-800/50 border-b border-slate-700 px-6 py-4">
                <div className="flex items-center justify-center gap-4">
                    {steps.map((step, index) => (
                        <React.Fragment key={step.number}>
                            <div className="flex items-center gap-2">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentStep === step.number
                                    ? 'bg-indigo-600 text-white'
                                    : currentStep > step.number
                                        ? 'bg-green-600 text-white'
                                        : 'bg-slate-700 text-slate-400'
                                    }`}>
                                    {step.number}
                                </div>
                                <span className={`text-sm font-medium ${currentStep === step.number ? 'text-slate-200' : 'text-slate-400'
                                    }`}>
                                    {step.name}
                                </span>
                            </div>
                            {index < steps.length - 1 && (
                                <div className={`h-0.5 w-16 ${currentStep > step.number ? 'bg-green-600' : 'bg-slate-700'
                                    }`} />
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-5xl mx-auto">
                    {currentStep === 1 && (
                        <ExamDetailsForm
                            data={examData}
                            onChange={handleExamDataChange}
                        />
                    )}
                    {currentStep === 2 && (
                        <QuestionSelector
                            selectedQuestions={selectedQuestions}
                            onQuestionsChange={handleQuestionsChange}
                            subjectId={examData.subjectId}
                        />
                    )}
                    {currentStep === 3 && (
                        <ExamPreview
                            examData={examData}
                            questions={selectedQuestions}
                            onQuestionsChange={handleQuestionsChange}
                        />
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-800 border-t border-slate-700 px-6 py-4">
                <div className="flex items-center justify-between max-w-5xl mx-auto">
                    <button
                        onClick={handlePrevious}
                        disabled={currentStep === 1}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-slate-300 rounded hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ArrowLeft size={16} />
                        Previous
                    </button>

                    <div className="text-sm text-slate-400">
                        {selectedQuestions.length} question{selectedQuestions.length !== 1 ? 's' : ''} selected
                    </div>

                    {currentStep < 3 ? (
                        <button
                            onClick={handleNext}
                            disabled={!canProceed()}
                            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Next
                            <ArrowRight size={16} />
                        </button>
                    ) : (
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => handleSave(false)}
                                disabled={saving || selectedQuestions.length === 0}
                                className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-slate-300 rounded hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <Save size={16} />
                                {saving ? 'Saving...' : 'Save as Draft'}
                            </button>
                            <button
                                onClick={() => handleSave(true)}
                                disabled={saving || selectedQuestions.length === 0}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <CheckCircle size={16} />
                                {saving ? 'Publishing...' : 'Publish Exam'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ExamBuilder;
