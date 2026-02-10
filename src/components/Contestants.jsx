import React, { useState, useEffect } from 'react';
import { getContestants, createContestant, updateContestant, deleteContestant, getHouses } from '../api';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const Contestants = () => {
  const [contestants, setContestants] = useState([]);
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContestant, setEditingContestant] = useState(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    level: 'Basic 1', 
    house_id: '' 
  });

  const levels = [
    'Basic 1', 'Basic 2', 'Basic 3', 'Basic 4', 'Basic 5', 'Basic 6',
    'JHS 1', 'JHS 2', 'JHS 3'
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [contestantsData, housesData] = await Promise.all([
        getContestants(),
        getHouses()
      ]);
      setContestants(contestantsData);
      setHouses(housesData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingContestant) {
        await updateContestant(editingContestant.id, { 
          ...editingContestant, 
          ...formData 
        });
      } else {
        await createContestant({ 
          ...formData
        });
      }
      setIsModalOpen(false);
      setEditingContestant(null);
      setFormData({ name: '', level: 'Basic 1', house_id: '' });
      // Refresh only contestants
      const data = await getContestants();
      setContestants(data);
    } catch (error) {
      console.error('Failed to save contestant:', error);
    }
  };

  const handleEdit = (contestant) => {
    setEditingContestant(contestant);
    setFormData({ 
      name: contestant.name, 
      level: contestant.level, 
      house_id: contestant.house_id 
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this contestant?')) {
      try {
        await deleteContestant(id);
        const data = await getContestants();
        setContestants(data);
      } catch (error) {
        console.error('Failed to delete contestant:', error);
      }
    }
  };

  const getHouseName = (houseId) => {
    const house = houses.find(h => h.id === houseId);
    return house ? house.name : 'Unknown House';
  };
  
  const getHouseColor = (houseId) => {
    const house = houses.find(h => h.id === houseId);
    return house ? house.color : '#e5e7eb';
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-50">Contestants</h1>
        <button
          onClick={() => {
            setEditingContestant(null);
            setFormData({ name: '', level: 'Basic 1', house_id: houses[0]?.id || '' });
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
        >
          <Plus size={20} />
          Add Contestant
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Loading...</div>
      ) : (
        <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 overflow-hidden">
          <table className="min-w-full divide-y divide-slate-700">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">House</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {contestants.map((contestant) => (
                <tr key={contestant.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-slate-50">{contestant.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-300">{contestant.level}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span 
                      className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full"
                      style={{ 
                        backgroundColor: `${getHouseColor(contestant.house_id)}20`, 
                        color: getHouseColor(contestant.house_id) 
                      }}
                    >
                      {getHouseName(contestant.house_id)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-3">
                      <button
                        onClick={() => handleEdit(contestant)}
                        className="text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(contestant.id)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-50">
                {editingContestant ? 'Edit Contestant' : 'Add New Contestant'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-slate-300 mb-2 text-sm font-medium">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-slate-300 mb-2 text-sm font-medium">Level</label>
                <select
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {levels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-slate-300 mb-2 text-sm font-medium">House</label>
                <select
                  value={formData.house_id}
                  onChange={(e) => setFormData({ ...formData, house_id: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                >
                  <option value="" disabled>Select a house</option>
                  {houses.map(house => (
                    <option key={house.id} value={house.id}>{house.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contestants;
