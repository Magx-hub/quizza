import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, Save, X, ChevronRight, 
  Settings, Layers, BookOpen, Hash, List, FileText 
} from 'lucide-react';
import {
  getLevels, createLevel, updateLevel, deleteLevel,
  getSubjects, createSubject, updateSubject, deleteSubject,
  getStrands, createStrand, updateStrand, deleteStrand,
  getSubStrands, createSubStrand, updateSubStrand, deleteSubStrand,
  getContentStandards, createContentStandard, updateContentStandard, deleteContentStandard,
  getIndicators, createIndicator, updateIndicator, deleteIndicator
} from '../api';

const CurriculumSettings = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('levels'); // levels, subjects, strands, substrands, content_standards, indicators

  const tabs = [
    { id: 'levels', label: 'Levels', icon: Layers },
    { id: 'subjects', label: 'Subjects', icon: BookOpen },
    { id: 'strands', label: 'Strands', icon: Hash },
    { id: 'substrands', label: 'Sub-Strands', icon: List },
    { id: 'content_standards', label: 'Content Standards', icon: FileText },
    { id: 'indicators', label: 'Indicators', icon: ChevronRight },
  ];

  return (
    <div className="fixed inset-0 bg-slate-900 z-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <Settings className="text-indigo-400" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-50">Curriculum Settings</h2>
            <p className="text-sm text-slate-400">Manage curriculum hierarchy and structure</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Tabs */}
        <div className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors border-l-4 ${
                  activeTab === tab.id
                    ? 'bg-slate-700/50 border-indigo-500 text-indigo-400'
                    : 'border-transparent text-slate-400 hover:bg-slate-700/30 hover:text-slate-200'
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden bg-slate-900 p-6">
          <div className="h-full bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
            {activeTab === 'levels' && <LevelManager />}
            {activeTab === 'subjects' && <SubjectManager />}
            {activeTab === 'strands' && <StrandManager />}
            {activeTab === 'substrands' && <SubStrandManager />}
            {activeTab === 'content_standards' && <ContentStandardManager />}
            {activeTab === 'indicators' && <IndicatorManager />}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Entity Managers ---

const LevelManager = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState({ name: '' });

  useEffect(() => { loadItems(); }, []);

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await getLevels();
      setItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (currentItem.id) {
        await updateLevel(currentItem.id, currentItem.name);
      } else {
        await createLevel(currentItem.name);
      }
      setIsEditing(false);
      setCurrentItem({ name: '' });
      loadItems();
    } catch (error) {
      alert('Error saving level: ' + error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure? This will delete all associated subjects!')) return;
    try {
      await deleteLevel(id);
      loadItems();
    } catch (error) {
      alert('Error deleting level: ' + error);
    }
  };

  return (
    <EntityManagerLayout
      title="Levels"
      loading={loading}
      onAdd={() => { setCurrentItem({ name: '' }); setIsEditing(true); }}
    >
      {isEditing && (
        <div className="p-4 bg-slate-800 border-b border-slate-700 flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-xs text-slate-400 mb-1">Level Name</label>
            <input
              value={currentItem.name}
              onChange={e => setCurrentItem({ ...currentItem, name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50"
              placeholder="e.g. B7"
            />
          </div>
          <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Save</button>
          <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-slate-400 hover:text-white">Cancel</button>
        </div>
      )}
      <div className="overflow-y-auto flex-1 p-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="py-2 px-4">ID</th>
              <th className="py-2 px-4">Name</th>
              <th className="py-2 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                <td className="py-3 px-4 text-slate-500 font-mono text-sm">{item.id}</td>
                <td className="py-3 px-4 text-slate-200">{item.name}</td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="text-indigo-400 hover:text-indigo-300"><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EntityManagerLayout>
  );
};

const SubjectManager = () => {
  const [items, setItems] = useState([]);
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState({ name: '', level_id: '' });

  useEffect(() => { loadItems(); loadLevels(); }, []);

  const loadItems = async () => {
    setLoading(true);
    const data = await getSubjects();
    setItems(data);
    setLoading(false);
  };

  const loadLevels = async () => {
    const data = await getLevels();
    setLevels(data);
  };

  const handleSave = async () => {
    try {
      if (currentItem.id) {
        await updateSubject(currentItem.id, parseInt(currentItem.level_id), currentItem.name);
      } else {
        await createSubject(parseInt(currentItem.level_id), currentItem.name);
      }
      setIsEditing(false);
      setCurrentItem({ name: '', level_id: '' });
      loadItems();
    } catch (error) {
      alert('Error saving subject: ' + error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    try { await deleteSubject(id); loadItems(); } catch (error) { alert(error); }
  };

  return (
    <EntityManagerLayout
      title="Subjects"
      loading={loading}
      onAdd={() => { setCurrentItem({ name: '', level_id: levels[0]?.id || '' }); setIsEditing(true); }}
    >
      {isEditing && (
        <div className="p-4 bg-slate-800 border-b border-slate-700 grid grid-cols-2 gap-4 items-end">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Level</label>
            <select
              value={currentItem.level_id}
              onChange={e => setCurrentItem({ ...currentItem, level_id: e.target.value })}
              className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50"
            >
              <option value="">Select Level</option>
              {levels.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Subject Name</label>
            <input
              value={currentItem.name}
              onChange={e => setCurrentItem({ ...currentItem, name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50"
            />
          </div>
          <div className="col-span-2 flex gap-2 justify-end">
            <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Save</button>
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-slate-400 hover:text-white">Cancel</button>
          </div>
        </div>
      )}
      <div className="overflow-y-auto flex-1 p-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="py-2 px-4">Level</th>
              <th className="py-2 px-4">Subject</th>
              <th className="py-2 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => {
              const level = levels.find(l => l.id === item.level_id);
              return (
                <tr key={item.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                  <td className="py-3 px-4 text-indigo-400">{level?.name || item.level_id}</td>
                  <td className="py-3 px-4 text-slate-200">{item.name}</td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="text-indigo-400 hover:text-indigo-300"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </EntityManagerLayout>
  );
};

const StrandManager = () => {
  const [items, setItems] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState({ name: '', code: '', subject_id: '' });

  useEffect(() => { loadItems(); loadSubjects(); }, []);

  const loadItems = async () => {
    setLoading(true);
    setItems(await getStrands());
    setLoading(false);
  };

  const loadSubjects = async () => {
    setSubjects(await getSubjects());
  };

  const handleSave = async () => {
    try {
      if (currentItem.id) {
        await updateStrand(currentItem.id, parseInt(currentItem.subject_id), currentItem.code, currentItem.name);
      } else {
        await createStrand(parseInt(currentItem.subject_id), currentItem.code, currentItem.name);
      }
      setIsEditing(false);
      setCurrentItem({ name: '', code: '', subject_id: '' });
      loadItems();
    } catch (error) {
      alert(error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    try { await deleteStrand(id); loadItems(); } catch (error) { alert(error); }
  };

  return (
    <EntityManagerLayout title="Strands" loading={loading} onAdd={() => { setCurrentItem({ name: '', code: '', subject_id: subjects[0]?.id || '' }); setIsEditing(true); }}>
      {isEditing && (
        <div className="p-4 bg-slate-800 border-b border-slate-700 grid grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Subject</label>
            <select value={currentItem.subject_id} onChange={e => setCurrentItem({ ...currentItem, subject_id: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50">
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Code</label>
            <input value={currentItem.code} onChange={e => setCurrentItem({ ...currentItem, code: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50" placeholder="e.g. B7.1.1" />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Strand Name</label>
            <input value={currentItem.name} onChange={e => setCurrentItem({ ...currentItem, name: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50" />
          </div>
          <div className="col-span-3 flex gap-2 justify-end">
            <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Save</button>
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-slate-400 hover:text-white">Cancel</button>
          </div>
        </div>
      )}
      <div className="overflow-y-auto flex-1 p-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="py-2 px-4">Code</th>
              <th className="py-2 px-4">Strand</th>
              <th className="py-2 px-4">Subject</th>
              <th className="py-2 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => {
              const subject = subjects.find(s => s.id === item.subject_id);
              return (
                <tr key={item.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                  <td className="py-3 px-4 font-mono text-indigo-400">{item.code}</td>
                  <td className="py-3 px-4 text-slate-200">{item.name}</td>
                  <td className="py-3 px-4 text-slate-400 text-sm">{subject?.name}</td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="text-indigo-400 hover:text-indigo-300"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </EntityManagerLayout>
  );
};

const SubStrandManager = () => {
  const [items, setItems] = useState([]);
  const [strands, setStrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState({ name: '', code: '', strand_id: '' });

  useEffect(() => { loadItems(); loadStrands(); }, []);

  const loadItems = async () => {
    setLoading(true);
    setItems(await getSubStrands());
    setLoading(false);
  };

  const loadStrands = async () => {
    setStrands(await getStrands());
  };

  const handleSave = async () => {
    try {
      if (currentItem.id) {
        await updateSubStrand(currentItem.id, parseInt(currentItem.strand_id), currentItem.code, currentItem.name);
      } else {
        await createSubStrand(parseInt(currentItem.strand_id), currentItem.code, currentItem.name);
      }
      setIsEditing(false);
      setCurrentItem({ name: '', code: '', strand_id: '' });
      loadItems();
    } catch (error) { alert(error); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    try { await deleteSubStrand(id); loadItems(); } catch (error) { alert(error); }
  };

  return (
    <EntityManagerLayout title="Sub-Strands" loading={loading} onAdd={() => { setCurrentItem({ name: '', code: '', strand_id: strands[0]?.id || '' }); setIsEditing(true); }}>
      {isEditing && (
        <div className="p-4 bg-slate-800 border-b border-slate-700 grid grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Strand</label>
            <select value={currentItem.strand_id} onChange={e => setCurrentItem({ ...currentItem, strand_id: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50">
              <option value="">Select Strand</option>
              {strands.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Code</label>
            <input value={currentItem.code} onChange={e => setCurrentItem({ ...currentItem, code: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50" />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Sub-Strand Name</label>
            <input value={currentItem.name} onChange={e => setCurrentItem({ ...currentItem, name: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50" />
          </div>
          <div className="col-span-3 flex gap-2 justify-end">
            <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Save</button>
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-slate-400 hover:text-white">Cancel</button>
          </div>
        </div>
      )}
      <div className="overflow-y-auto flex-1 p-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="py-2 px-4">Code</th>
              <th className="py-2 px-4">Sub-Strand</th>
              <th className="py-2 px-4">Strand</th>
              <th className="py-2 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => {
              const strand = strands.find(s => s.id === item.strand_id);
              return (
                <tr key={item.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                  <td className="py-3 px-4 font-mono text-indigo-400">{item.code}</td>
                  <td className="py-3 px-4 text-slate-200">{item.name}</td>
                  <td className="py-3 px-4 text-slate-400 text-sm">{strand?.name}</td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="text-indigo-400 hover:text-indigo-300"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </EntityManagerLayout>
  );
};

const ContentStandardManager = () => {
  const [items, setItems] = useState([]);
  const [subStrands, setSubStrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState({ description: '', code: '', sub_strand_id: '' });

  useEffect(() => { loadItems(); loadSubStrands(); }, []);

  const loadItems = async () => {
    setLoading(true);
    setItems(await getContentStandards());
    setLoading(false);
  };

  const loadSubStrands = async () => {
    setSubStrands(await getSubStrands());
  };

  const handleSave = async () => {
    try {
      if (currentItem.id) {
        await updateContentStandard(currentItem.id, parseInt(currentItem.sub_strand_id), currentItem.code, currentItem.description);
      } else {
        await createContentStandard(parseInt(currentItem.sub_strand_id), currentItem.code, currentItem.description);
      }
      setIsEditing(false);
      setCurrentItem({ description: '', code: '', sub_strand_id: '' });
      loadItems();
    } catch (error) { alert(error); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    try { await deleteContentStandard(id); loadItems(); } catch (error) { alert(error); }
  };

  return (
    <EntityManagerLayout title="Content Standards" loading={loading} onAdd={() => { setCurrentItem({ description: '', code: '', sub_strand_id: subStrands[0]?.id || '' }); setIsEditing(true); }}>
      {isEditing && (
        <div className="p-4 bg-slate-800 border-b border-slate-700 grid grid-cols-2 gap-4 items-end">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Sub-Strand</label>
            <select value={currentItem.sub_strand_id} onChange={e => setCurrentItem({ ...currentItem, sub_strand_id: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50">
              <option value="">Select Sub-Strand</option>
              {subStrands.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Code</label>
            <input value={currentItem.code} onChange={e => setCurrentItem({ ...currentItem, code: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs text-slate-400 mb-1">Description</label>
            <textarea value={currentItem.description} onChange={e => setCurrentItem({ ...currentItem, description: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50 h-20" />
          </div>
          <div className="col-span-2 flex gap-2 justify-end">
            <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Save</button>
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-slate-400 hover:text-white">Cancel</button>
          </div>
        </div>
      )}
      <div className="overflow-y-auto flex-1 p-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="py-2 px-4 w-32">Code</th>
              <th className="py-2 px-4">Description</th>
              <th className="py-2 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                <td className="py-3 px-4 font-mono text-indigo-400 align-top">{item.code}</td>
                <td className="py-3 px-4 text-slate-200">{item.description}</td>
                <td className="py-3 px-4 text-right space-x-2 align-top">
                  <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="text-indigo-400 hover:text-indigo-300"><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EntityManagerLayout>
  );
};

const IndicatorManager = () => {
  const [items, setItems] = useState([]);
  const [contentStandards, setContentStandards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState({ description: '', code: '', content_standard_id: '' });

  useEffect(() => { loadItems(); loadContentStandards(); }, []);

  const loadItems = async () => {
    setLoading(true);
    setItems(await getIndicators());
    setLoading(false);
  };

  const loadContentStandards = async () => {
    setContentStandards(await getContentStandards());
  };

  const handleSave = async () => {
    try {
      if (currentItem.id) {
        await updateIndicator(currentItem.id, parseInt(currentItem.content_standard_id), currentItem.code, currentItem.description);
      } else {
        await createIndicator(parseInt(currentItem.content_standard_id), currentItem.code, currentItem.description);
      }
      setIsEditing(false);
      setCurrentItem({ description: '', code: '', content_standard_id: '' });
      loadItems();
    } catch (error) { alert(error); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    try { await deleteIndicator(id); loadItems(); } catch (error) { alert(error); }
  };

  return (
    <EntityManagerLayout title="Indicators" loading={loading} onAdd={() => { setCurrentItem({ description: '', code: '', content_standard_id: contentStandards[0]?.id || '' }); setIsEditing(true); }}>
      {isEditing && (
        <div className="p-4 bg-slate-800 border-b border-slate-700 grid grid-cols-2 gap-4 items-end">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Content Standard</label>
            <select value={currentItem.content_standard_id} onChange={e => setCurrentItem({ ...currentItem, content_standard_id: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50">
              <option value="">Select Standard</option>
              {contentStandards.map(s => <option key={s.id} value={s.id}>{s.code}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Code</label>
            <input value={currentItem.code} onChange={e => setCurrentItem({ ...currentItem, code: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs text-slate-400 mb-1">Description</label>
            <textarea value={currentItem.description} onChange={e => setCurrentItem({ ...currentItem, description: e.target.value })} className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-slate-50 h-20" />
          </div>
          <div className="col-span-2 flex gap-2 justify-end">
            <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Save</button>
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-slate-400 hover:text-white">Cancel</button>
          </div>
        </div>
      )}
      <div className="overflow-y-auto flex-1 p-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="py-2 px-4 w-32">Code</th>
              <th className="py-2 px-4">Description</th>
              <th className="py-2 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                <td className="py-3 px-4 font-mono text-indigo-400 align-top">{item.code}</td>
                <td className="py-3 px-4 text-slate-200">{item.description}</td>
                <td className="py-3 px-4 text-right space-x-2 align-top">
                  <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="text-indigo-400 hover:text-indigo-300"><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EntityManagerLayout>
  );
};

const EntityManagerLayout = ({ title, loading, onAdd, children }) => (
  <div className="flex flex-col h-full">
    <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800">
      <h3 className="text-lg font-medium text-slate-200">{title}</h3>
      <button 
        onClick={onAdd}
        className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
      >
        <Plus size={16} />
        Add New
      </button>
    </div>
    {loading ? (
      <div className="flex-1 flex items-center justify-center text-slate-400">Loading...</div>
    ) : (
      children
    )}
  </div>
);

export default CurriculumSettings;
