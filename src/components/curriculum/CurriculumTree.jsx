import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, ChevronDown, 
  Layers, BookOpen, Hash, List, FileText, CheckCircle2, Loader2
} from 'lucide-react';
import {
  getLevels,
  getSubjectsByLevel,
  getStrandsBySubject,
  getSubStrandsByStrand,
  getContentStandardsBySubStrand,
  getIndicatorsByContentStandard
} from '../../api';

const TreeNode = ({ item, type, onSelect, selectedId, parents = [] }) => {
  const [expanded, setExpanded] = useState(false);
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  const isSelected = selectedId === `${type}-${item.id}`;
  const isLeaf = type === 'indicator';

  const getNextType = () => {
    switch (type) {
      case 'level': return 'subject';
      case 'subject': return 'strand';
      case 'strand': return 'sub_strand';
      case 'sub_strand': return 'content_standard';
      case 'content_standard': return 'indicator';
      default: return null;
    }
  };

  const fetchChildren = async () => {
    if (hasLoaded || isLeaf) return;
    
    setLoading(true);
    try {
      let data = [];
      switch (type) {
        case 'level': data = await getSubjectsByLevel(item.id); break;
        case 'subject': data = await getStrandsBySubject(item.id); break;
        case 'strand': data = await getSubStrandsByStrand(item.id); break;
        case 'sub_strand': data = await getContentStandardsBySubStrand(item.id); break;
        case 'content_standard': data = await getIndicatorsByContentStandard(item.id); break;
      }
      setChildren(data || []);
      setHasLoaded(true);
    } catch (error) {
      console.error(`Failed to fetch children for ${type} ${item.id}:`, error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (e) => {
    e.stopPropagation();
    if (isLeaf) {
      handleSelect(e);
      return;
    }

    if (!expanded && !hasLoaded) {
      await fetchChildren();
    }
    setExpanded(!expanded);
  };

  const handleSelect = (e) => {
    e.stopPropagation();
    onSelect(type, item, parents);
  };

  const getIcon = () => {
    if (loading) return <Loader2 size={14} className="animate-spin text-slate-400" />;
    switch (type) {
      case 'level': return <Layers size={14} className="text-emerald-400" />;
      case 'subject': return <BookOpen size={14} className="text-blue-400" />;
      case 'strand': return <Hash size={14} className="text-purple-400" />;
      case 'sub_strand': return <List size={14} className="text-orange-400" />;
      case 'content_standard': return <FileText size={14} className="text-slate-400" />;
      case 'indicator': return <CheckCircle2 size={14} className="text-green-400" />;
      default: return <FileText size={14} />;
    }
  };

  const nextType = getNextType();
  const currentParents = [...parents, { type, item }];

  return (
    <div className="ml-2">
      <div 
        className={`
          flex items-center gap-2 py-1.5 px-2 rounded cursor-pointer transition-colors
          ${isSelected ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-700/50 hover:text-slate-50'}
        `}
        onClick={handleSelect}
      >
        {!isLeaf && (
          <div 
            onClick={handleToggle}
            className={`p-0.5 rounded hover:bg-slate-600/50 ${expanded ? 'rotate-90' : ''} transition-transform`}
          >
             <ChevronRight size={14} className={isSelected ? 'text-white' : 'text-slate-500'} />
          </div>
        )}
        {isLeaf && <div className="w-4" />} {/* Spacer for indentation matching */}
        
        <div className="opacity-80">
          {getIcon()}
        </div>
        
        <span className="truncate text-sm select-none">
          {item.code ? <span className="font-mono text-xs opacity-70 mr-2">{item.code}</span> : null}
          {item.name || item.description?.substring(0, 30) + (item.description?.length > 30 ? '...' : '')}
        </span>
      </div>

      {expanded && nextType && (
        <div className="border-l border-slate-700 ml-3 pl-1">
          {loading && children.length === 0 ? (
            <div className="pl-6 py-1 text-xs text-slate-500">Loading...</div>
          ) : children.length === 0 ? (
             <div className="pl-6 py-1 text-xs text-slate-500">No items</div>
          ) : (
            children.map(child => (
              <TreeNode
                key={child.id}
                item={child}
                type={nextType}
                onSelect={onSelect}
                selectedId={selectedId}
                parents={currentParents}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};

const CurriculumTree = ({ onSelect, selectedId }) => {
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLevels = async () => {
      try {
        const data = await getLevels();
        setLevels(data || []);
      } catch (error) {
        console.error("Failed to fetch levels:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLevels();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <Loader2 className="animate-spin text-indigo-500" size={24} />
      </div>
    );
  }

  return (
    <div className="overflow-y-auto h-full pr-2">
      {levels.map(level => (
        <TreeNode
          key={level.id}
          item={level}
          type="level"
          onSelect={onSelect}
          selectedId={selectedId}
          parents={[]}
        />
      ))}
      {levels.length === 0 && (
        <div className="text-center text-slate-500 text-sm py-8">
          No hierarchy defined. Add a Level to start.
        </div>
      )}
    </div>
  );
};

export default CurriculumTree;
