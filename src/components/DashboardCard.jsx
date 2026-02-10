// components/DashboardCard.jsx
import React from 'react';
import { ChevronRight, User, Plus } from 'lucide-react';

const DashboardCard = ({
  title,
  icon,
  value,
  change,
  color,
  data,
  metric,
  metricValue,
  metricChange,
  action,
  preview,
  showCategories,
  showQuizzes,
  showList,
  houses
}) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-green-500/20 text-green-400';
      case 'scheduled': return 'bg-blue-500/20 text-blue-400';
      case 'completed': return 'bg-slate-700 text-slate-300';
      default: return 'bg-slate-700 text-slate-300';
    }
  };

  return (
    <div className="bg-slate-800 border border-slate-700 dashboard-card hover:shadow-xl hover:scale-105 transition-all duration-300 rounded-xl p-6">
      <div className="card-header flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          {icon}
          <h3 className="card-title text-lg font-semibold text-slate-50">{title}</h3>
        </div>
        {change && (
          <span className="text-sm font-medium text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
            {change}
          </span>
        )}
      </div>
      
      <div className="mb-4">
        <div className="flex items-end space-x-2">
          <p className="card-value text-3xl font-bold text-slate-50">{value}</p>
          {metric && (
            <div className="ml-auto text-right">
              <p className="card-metric text-sm text-slate-400">{metric}</p>
              <div className="flex items-center space-x-1">
                <p className="text-xl font-bold text-slate-50">{metricValue}</p>
                {metricChange && (
                  <span className="text-xs text-green-400">{metricChange}</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Card Content */}
      {preview && (
        <div className="flex space-x-2 mb-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center border border-slate-600">
              <User size={16} className="text-slate-400" />
            </div>
          ))}
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-600">
            <span className="text-xs text-slate-400">+{parseInt(value) - 4}</span>
          </div>
        </div>
      )}
      
      {showCategories && (
        <div className="mb-4">
          <div className="grid grid-cols-2 gap-2">
            {data.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-slate-400">{item.category}</span>
                <span className="text-sm font-medium text-slate-50">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {showQuizzes && (
        <div className="space-y-2 mb-4">
          {data.map((quiz, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm text-slate-300">{quiz.name}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(quiz.status)}`}>
                {quiz.status}
              </span>
            </div>
          ))}
        </div>
      )}
      
      {showList && (
        <div className="mb-4">
          <div className="grid grid-cols-2 gap-2">
            {data.map((className, index) => (
              <div key={index} className="text-sm text-slate-300 bg-slate-700/50 rounded-lg px-3 py-2 border border-slate-600">
                {className}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {houses && (
        <div className="mb-4">
          <div className="grid grid-cols-2 gap-3">
            {houses.map((house, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className={`w-3 h-3 ${house.color} rounded-full ring-2 ring-slate-700`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-50">{house.name}</p>
                  <p className="text-xs text-slate-400">{house.points} points</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Action Button */}
      <button className="w-full bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-2 px-4 rounded-lg hover:from-indigo-700 hover:to-indigo-900 transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-indigo-500/20 active:scale-95">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {action === 'Create Quiz' ? (
              <>
                <Plus size={16} className="text-white" />
                <span className="text-sm font-medium">{action}</span>
              </>
            ) : (
              <span className="text-sm font-medium">{action}</span>
            )}
          </div>
          <ChevronRight size={16} className="text-white" />
        </div>
      </button>
    </div>
  );
};

export default DashboardCard;