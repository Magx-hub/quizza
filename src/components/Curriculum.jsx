import React, { useState } from 'react';
import {
  Plus, Edit2, Trash2, Layers, BookOpen, Hash, List, FileText, Settings
} from 'lucide-react';
import {
  createLevel, updateLevel, deleteLevel,
  createSubject, updateSubject, deleteSubject,
  createStrand, updateStrand, deleteStrand,
  createSubStrand, updateSubStrand, deleteSubStrand,
  createContentStandard, updateContentStandard, deleteContentStandard,
  createIndicator, updateIndicator, deleteIndicator
} from '../api';

import CurriculumTree from './curriculum/CurriculumTree';
import IndicatorView from './curriculum/IndicatorView';

const Curriculum = () => {
  const [selectedNode, setSelectedNode] = useState(null); // { type, item, parents }
  const [refreshTreeKey, setRefreshTreeKey] = useState(0);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [modalType, setModalType] = useState(null); // 'level', 'subject', etc.
  const [formData, setFormData] = useState({});

  const handleSelect = (type, item, parents) => {
    setSelectedNode({ type, item, parents });
  };

  const reloadTree = () => {
    setRefreshTreeKey(prev => prev + 1);
  };

  // --- CRUD Handlers ---

  const handleDelete = async () => {
    if (!selectedNode) return;
    const { type, item } = selectedNode;

    if (!confirm(`Are you sure you want to delete this ${type}? All children will be deleted.`)) return;

    try {
      switch (type) {
        case 'level': await deleteLevel(item.id); break;
        case 'subject': await deleteSubject(item.id); break;
        case 'strand': await deleteStrand(item.id); break;
        case 'sub_strand': await deleteSubStrand(item.id); break;
        case 'content_standard': await deleteContentStandard(item.id); break;
        case 'indicator': await deleteIndicator(item.id); break;
      }
      setSelectedNode(null);
      reloadTree();
    } catch (error) {
      console.error('Delete failed:', error);
      alert('Failed to delete: ' + error);
    }
  };

  const openModal = (isEdit = false) => {
    if (isEdit) {
      if (!selectedNode) return;
      setEditingItem(selectedNode.item);
      setFormData({ ...selectedNode.item });
      setModalType(selectedNode.type);
    } else {
      // Create new child
      setEditingItem(null);
      setFormData({ name: '', code: '', description: '' });

      // Determine type based on selection
      if (!selectedNode) {
        setModalType('level');
      } else {
        switch (selectedNode.type) {
          case 'level': setModalType('subject'); break;
          case 'subject': setModalType('strand'); break;
          case 'strand': setModalType('sub_strand'); break;
          case 'sub_strand': setModalType('content_standard'); break;
          case 'content_standard': setModalType('indicator'); break;
          case 'indicator': alert('Cannot add child to indicator'); return;
        }
      }
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        // Update existing
        const { type } = selectedNode;
        const { parents } = selectedNode;
        // Need parent IDs for some updates if the API requires them, 
        // essentially we are updating the currently selected node
        // The API methods: updateLevel(id, name), updateSubject(id, levelId, name), etc.
        // We need to extract parent IDs from 'parents' array.
        // parents[0] is root, parents[last] is direct parent.

        switch (type) {
          case 'level': await updateLevel(editingItem.id, formData.name); break;
          case 'subject': await updateSubject(editingItem.id, parents.find(p => p.type === 'level').item.id, formData.name); break;
          case 'strand':
            const subj = parents.find(p => p.type === 'subject').item;
            await updateStrand(editingItem.id, subj.id, formData.code, formData.name);
            break;
          case 'sub_strand':
            const strand = parents.find(p => p.type === 'strand').item;
            await updateSubStrand(editingItem.id, strand.id, formData.code, formData.name);
            break;
          case 'content_standard':
            const sub = parents.find(p => p.type === 'sub_strand').item;
            await updateContentStandard(editingItem.id, sub.id, formData.code, formData.description);
            break;
          case 'indicator':
            const cs = parents.find(p => p.type === 'content_standard').item;
            await updateIndicator(editingItem.id, cs.id, formData.code, formData.description);
            break;
        }
      } else {
        // Create new child of selectedNode
        // If selectedNode is null, we are creating a Level
        if (!selectedNode) {
          await createLevel(formData.name);
        } else {
          const parentId = selectedNode.item.id;
          switch (selectedNode.type) {
            case 'level': await createSubject(parentId, formData.name); break;
            case 'subject': await createStrand(parentId, formData.code, formData.name); break;
            case 'strand': await createSubStrand(parentId, formData.code, formData.name); break;
            case 'sub_strand': await createContentStandard(parentId, formData.code, formData.description); break;
            case 'content_standard': await createIndicator(parentId, formData.code, formData.description); break;
          }
        }
      }
      setIsModalOpen(false);
      reloadTree();
      // If we edited the current node, update the view name
      if (editingItem) {
        setSelectedNode(prev => ({ ...prev, item: { ...prev.item, ...formData } }));
      }
    } catch (error) {
      console.error('Save failed:', error);
      alert('Failed to save: ' + error);
    }
  };

  const renderDetailView = () => {
    if (!selectedNode) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-slate-500">
          <Layers size={64} className="mb-4 opacity-20" />
          <p className="text-lg">Select an item from the curriculum tree</p>
          <button
            onClick={() => openModal(false)}
            className="mt-6 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus size={18} />
            Create New Level
          </button>
        </div>
      );
    }

    const { type, item, parents } = selectedNode;

    // Independent View for Indicator
    if (type === 'indicator') {
      return <IndicatorView indicator={item} parents={parents} />;
    }

    // Generic View for other nodes
    return (
      <div className="h-full flex flex-col">
        <div className="mb-8 p-6 bg-slate-800/30 rounded-xl border border-slate-700/50">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                  {type.replace('_', ' ')}
                </span>
                {item.code && <span className="font-mono text-indigo-400">{item.code}</span>}
              </div>
              <h2 className="text-3xl font-bold text-slate-50 mb-2">{item.name || item.description}</h2>
              {item.description && item.name && <p className="text-slate-400">{item.description}</p>}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => openModal(true)}
                className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded transition-colors"
                title="Edit"
              >
                <Edit2 size={20} />
              </button>
              <button
                onClick={handleDelete}
                className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                title="Delete"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-xl m-1">
          <p className="mb-4">Use the sidebar to navigate children</p>
          <button
            onClick={() => openModal(false)}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-indigo-400 rounded-lg flex items-center gap-2 transition-colors border border-slate-700"
          >
            <Plus size={18} />
            Add {
              type === 'level' ? 'Subject' :
                type === 'subject' ? 'Strand' :
                  type === 'strand' ? 'Sub-strand' :
                    type === 'sub_strand' ? 'Content Standard' :
                      type === 'content_standard' ? 'Indicator' : 'Child'
            }
          </button>
        </div>
      </div>
    );
  };

  const renderFormFields = () => {
    const isCodeRequired = ['strand', 'sub_strand', 'content_standard', 'indicator'].includes(modalType);
    const isDescriptionRequired = ['content_standard', 'indicator'].includes(modalType);
    // Name is required for Level, Subject, Strand, SubStrand
    // Description effectively replaces Name for ContentStandard and Indicator in the UI (though API uses description field)

    return (
      <div className="space-y-4">
        {isCodeRequired && (
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Code</label>
            <input
              type="text"
              value={formData.code || ''}
              onChange={e => setFormData({ ...formData, code: e.target.value })}
              className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
              placeholder="e.g. A1, 1.1, etc."
            />
          </div>
        )}
        {!isDescriptionRequired && (
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
            <input
              type="text"
              value={formData.name || ''}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
              placeholder="Name of the item"
            />
          </div>
        )}
        {isDescriptionRequired && (
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
            <textarea
              value={formData.description || ''}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-slate-50 h-32 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
              placeholder="Full text..."
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex overflow-hidden bg-slate-900">
      {/* Left Pane: Tree */}
      <div className="w-80 border-r border-slate-700 bg-slate-800/30 flex flex-col">
        <div className="p-4 border-b border-slate-700 bg-slate-800 flex justify-between items-center shrink-0">
          <span className="font-semibold text-slate-300 flex items-center gap-2">
            <Layers size={18} />
            Curriculum
          </span>
          <button
            onClick={() => { setSelectedNode(null); openModal(false); }}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded"
            title="Add Level"
          >
            <Plus size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
          <CurriculumTree
            key={refreshTreeKey}
            onSelect={handleSelect}
            selectedId={selectedNode ? `${selectedNode.type}-${selectedNode.item.id}` : null}
          />
        </div>
      </div>

      {/* Right Pane: Detail View */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-900">
        <div className="flex-1 overflow-y-auto p-6">
          {renderDetailView()}
        </div>
      </div>

      {/* Shared Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 w-full max-w-lg shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <h2 className="text-xl font-bold text-slate-50 mb-4 capitalize">
              {editingItem ? 'Edit' : 'Add'} {modalType?.replace('_', ' ')}
            </h2>
            <form onSubmit={handleSave} className="space-y-6">
              {renderFormFields()}

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-700/50">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-300 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-lg shadow-indigo-900/20"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Curriculum;
