import React, { useState, useEffect } from 'react';
import { searchCurriculum } from '../api';
import { Search, ChevronRight, Layers, BookOpen, Hash, List, Check } from 'lucide-react';

const CurriculumSelector = ({ onSelect, onClose }) => {
  const [viewDepth, setViewDepth] = useState(0);
  const [selection, setSelection] = useState({
    level: null,
    subject: null,
    strand: null,
    sub_strand: null,
    content_standard: null
  });
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [selection, viewDepth]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const searchParams = {
        level: selection.level || null,
        subject: selection.subject || null,
        page: 1,
        page_size: 1000
      };
      const [data, _] = await searchCurriculum(searchParams);
      setItems(data);
    } catch (error) {
      console.error('Failed to fetch curriculum:', error);
    } finally {
      setLoading(false);
    }
  };

  const getGroupedItems = () => {
    if (loading) return [];
    
    let filtered = items;
    if (viewDepth > 1 && selection.strand) filtered = filtered.filter(i => i.strand === selection.strand);
    if (viewDepth > 2 && selection.sub_strand) filtered = filtered.filter(i => i.sub_strand === selection.sub_strand);
    if (viewDepth > 3 && selection.content_standard) filtered = filtered.filter(i => i.content_standard === selection.content_standard);

    const groups = new Set();
    const result = [];

    filtered.forEach(item => {
      let key;
      switch(viewDepth) {
        case 0: key = item.level; break;
        case 1: key = item.subject; break;
        case 2: key = item.strand; break;
        case 3: key = item.sub_strand; break;
        case 4: key = item.content_standard; break;
        case 5: result.push(item); return;
      }

      if (key && !groups.has(key)) {
        groups.add(key);
        result.push({ name: key });
      }
    });

    if (viewDepth < 5) return result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  };

  const handleItemClick = (item) => {
    if (viewDepth === 5) {
      onSelect(item);
    } else {
      const nextDepth = viewDepth + 1;
      const newSelection = { ...selection };
      switch(viewDepth) {
        case 0: newSelection.level = item.name; break;
        case 1: newSelection.subject = item.name; break;
        case 2: newSelection.strand = item.name; break;
        case 3: newSelection.sub_strand = item.name; break;
        case 4: newSelection.content_standard = item.name; break;
      }
      setSelection(newSelection);
      setViewDepth(nextDepth);
    }
  };

  const handleBack = () => {
    if (viewDepth > 0) {
      const prevDepth = viewDepth - 1;
      const newSelection = { ...selection };
      if (prevDepth < 1) newSelection.level = null;
      if (prevDepth < 2) newSelection.subject = null;
      if (prevDepth < 3) newSelection.strand = null;
      if (prevDepth < 4) newSelection.sub_strand = null;
      if (prevDepth < 5) newSelection.content_standard = null;
      
      setSelection(newSelection);
      setViewDepth(prevDepth);
    }
  };

  const getTitle = () => {
    switch(viewDepth) {
      case 0: return 'Select Level';
      case 1: return `Select Subject (${selection.level})`;
      case 2: return 'Select Strand';
      case 3: return 'Select Sub-strand';
      case 4: return 'Select Content Standard';
      case 5: return 'Select Indicator';
      default: return 'Select Curriculum';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60]">
      <div className="bg-slate-800 border border-slate-700 rounded-xl w-full max-w-2xl h-[600px] flex flex-col shadow-2xl">
        <div className="p-4 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center gap-2">
            {viewDepth > 0 && (
              <button onClick={handleBack} className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white">
                <ChevronRight className="rotate-180" size={20} />
              </button>
            )}
            <h3 className="font-bold text-slate-50">{getTitle()}</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">Close</button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="text-center text-slate-500 py-10">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              {getGroupedItems().map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleItemClick(item)}
                  className="flex items-center p-3 bg-slate-900/50 hover:bg-slate-700 border border-slate-700/50 rounded-lg text-left transition-colors"
                >
                  <div className="p-2 rounded-full bg-indigo-500/10 text-indigo-400 mr-3">
                    {viewDepth === 0 && <Layers size={16} />}
                    {viewDepth === 1 && <BookOpen size={16} />}
                    {viewDepth === 2 && <Hash size={16} />}
                    {viewDepth >= 3 && <List size={16} />}
                  </div>
                  <div className="flex-1">
                    {viewDepth === 5 ? (
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                           <span className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-0.5 rounded font-mono">
                            {item.curriculum_code}
                          </span>
                        </div>
                        <p className="text-slate-300 text-sm">{item.indicator}</p>
                      </div>
                    ) : (
                      <span className="text-slate-200 font-medium">{item.name}</span>
                    )}
                  </div>
                  <ChevronRight size={16} className="text-slate-500" />
                </button>
              ))}
              {getGroupedItems().length === 0 && (
                <div className="text-center text-slate-500 py-10">No items found</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CurriculumSelector;
