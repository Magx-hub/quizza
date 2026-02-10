import React, { useState, useEffect } from 'react';
import CurriculumSelector from './CurriculumSelector';

const QuestionForm = ({ initialData, onSubmit, onCancel, isCurriculumLocked = false }) => {
  const [formData, setFormData] = useState({
    text: '',
    type: 'mcq',
    options: ['', '', '', ''],
    correct_answer: 0,
    essay_answer: '',
    category: '',
    subject: '',
    difficulty: 1,
    marks: 1,
    time_limit: 60,
    curriculum_code: '',
    strand: '',
    sub_strand: '',
    indicator: '',
    image_path: '',
  });

  const [isCurriculumSelectorOpen, setIsCurriculumSelectorOpen] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({
        ...prev,
        ...initialData
      }));
    }
  }, [initialData]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData(prev => ({ ...prev, options: newOptions }));
  };

  const handleCurriculumSelect = (item) => {
    setFormData(prev => ({
      ...prev,
      curriculum_code: item.curriculum_code,
      subject: item.subject,
      category: item.strand,
      strand: item.strand,
      sub_strand: item.sub_strand,
      content_standard: item.content_standard,
      indicator: item.indicator,
      indicator_id: item.id
    }));
    setIsCurriculumSelectorOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Question Text</label>
          <textarea
            name="text"
            value={formData.text}
            onChange={handleFormChange}
            rows={3}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Image Path (Optional)</label>
          <input
            type="text"
            name="image_path"
            value={formData.image_path || ''}
            onChange={handleFormChange}
            placeholder="e.g. https://example.com/image.png or local path"
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
          />
          {formData.image_path && (
            <div className="mt-2 text-xs text-slate-400 italic">
              Preview (will show in exam if valid URL/path):
              <img
                src={formData.image_path}
                alt="Preview"
                className="mt-1 max-h-32 rounded border border-slate-700"
                onError={(e) => e.target.style.display = 'none'}
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Question Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleFormChange}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
          >
            <option value="mcq">Multiple Choice (MCQ)</option>
            <option value="essay">Essay</option>
          </select>
        </div>

        {formData.type === 'mcq' ? (
          <>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Options</label>
              {formData.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <input
                    type="radio"
                    name="correct_answer"
                    value={index}
                    checked={formData.correct_answer === index}
                    onChange={(e) => setFormData(prev => ({
                      ...prev, correct_answer: parseInt(e.target.value)
                    }))}
                    className="text-indigo-500 focus:ring-indigo-500"
                  />
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className="flex-1 px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
                    required
                  />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Sample Answer</label>
            <textarea
              name="essay_answer"
              value={formData.essay_answer}
              onChange={handleFormChange}
              rows={4}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
              placeholder="Enter a sample answer or marking scheme"
            />
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleFormChange}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
              required
              readOnly={isCurriculumLocked}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleFormChange}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
              required
              readOnly={isCurriculumLocked}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Difficulty</label>
            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleFormChange}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
            >
              <option value={1}>Easy</option>
              <option value={2}>Medium</option>
              <option value={3}>Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Marks</label>
            <input
              type="number"
              name="marks"
              value={formData.marks}
              onChange={handleFormChange}
              min="1"
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Time Limit (seconds)</label>
          <input
            type="number"
            name="time_limit"
            value={formData.time_limit}
            onChange={handleFormChange}
            min="10"
            max="300"
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Curriculum Code</label>
          <div className="flex gap-2">
            <input
              type="text"
              name="curriculum_code"
              value={formData.curriculum_code}
              readOnly
              placeholder="Select from curriculum..."
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-50"
            />
            {!isCurriculumLocked && (
              <button
                type="button"
                onClick={() => setIsCurriculumSelectorOpen(true)}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg whitespace-nowrap"
              >
                Select
              </button>
            )}
          </div>
        </div>

        {(formData.strand || formData.sub_strand || formData.content_standard || formData.indicator) && (
          <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 space-y-3">
            <h4 className="text-sm font-semibold text-slate-300">Curriculum Details</h4>

            <div className="grid grid-cols-1 gap-3 text-xs">
              {formData.strand && (
                <div>
                  <span className="text-slate-400 block mb-1">Strand</span>
                  <div className="text-slate-200">{formData.strand}</div>
                </div>
              )}
              {formData.sub_strand && (
                <div>
                  <span className="text-slate-400 block mb-1">Sub-strand</span>
                  <div className="text-slate-200">{formData.sub_strand}</div>
                </div>
              )}
              {formData.content_standard && (
                <div>
                  <span className="text-slate-400 block mb-1">Content Standard</span>
                  <div className="text-slate-200">{formData.content_standard}</div>
                </div>
              )}
              {formData.indicator && (
                <div>
                  <span className="text-slate-400 block mb-1">Indicator</span>
                  <div className="text-slate-200">{formData.indicator}</div>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex justify-end space-x-3 pt-4 border-t border-slate-600">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-slate-300 hover:text-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
          >
            Save Question
          </button>
        </div>
      </form>

      {isCurriculumSelectorOpen && (
        <CurriculumSelector
          onSelect={handleCurriculumSelect}
          onClose={() => setIsCurriculumSelectorOpen(false)}
        />
      )}
    </>
  );
};

export default QuestionForm;
