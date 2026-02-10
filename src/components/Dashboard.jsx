import React, { useState, useEffect } from 'react';
import { Play, Clock, CheckCircle, AlertCircle, ChevronRight, Calendar, TrendingUp, Users, Award, FileText } from 'lucide-react';
import { getDashboardStats, getRecentSessions, getHouses, seedDatabase } from '../api';
import DashboardCard from './DashboardCard';

const Dashboard = () => {
  const [activeView, setActiveView] = useState('today');
  const [seeding, setSeeding] = useState(false);
  const [stats, setStats] = useState({
    contestants: 0,
    questions: 0,
    quizzes: 0,
    classes: 0,
    students: 0,
    houses: 0
  });
  const [recentSessions, setRecentSessions] = useState([]);
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [statsData, sessionsData, housesData] = await Promise.all([
          getDashboardStats(),
          getRecentSessions(3),
          getHouses()
        ]);
        
        setStats(statsData);
        setRecentSessions(sessionsData);
        setHouses(housesData);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchData();
  }, []);

  const handleSeedDatabase = async () => {
    if (!window.confirm('Load sample data? This adds houses (Eagle, Falcon), level Basic 8, subject English Language, and sample questions. Safe to run again (skips if already present).')) return;
    setSeeding(true);
    try {
      await seedDatabase();
      const [statsData, sessionsData, housesData] = await Promise.all([
        getDashboardStats(),
        getRecentSessions(3),
        getHouses()
      ]);
      setStats(statsData);
      setRecentSessions(sessionsData);
      setHouses(housesData);
    } catch (error) {
      console.error('Seed failed:', error);
      alert('Failed to load sample data: ' + (error?.message || error));
    } finally {
      setSeeding(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  };

  const todaySchedule = [
    {
      id: 1,
      title: 'Math Challenge - Grade 7A',
      time: '10:00 AM - 11:00 AM',
      status: 'in-progress',
      students: 24,
      completed: 18,
      subject: 'Mathematics',
      color: 'bg-indigo-500',
    },
    {
      id: 2,
      title: 'Science Quiz - Grade 8B',
      time: '11:30 AM - 12:30 PM',
      status: 'upcoming',
      students: 28,
      subject: 'Science',
      color: 'bg-emerald-500',
    },
    {
      id: 3,
      title: 'History Test - Grade 6A',
      time: '2:00 PM - 3:00 PM',
      status: 'upcoming',
      students: 22,
      subject: 'History',
      color: 'bg-amber-500',
    },
  ];

  const pendingActions = [
    {
      id: 1,
      title: 'Grade Math Quiz',
      description: 'Grade 7A - 24 submissions waiting',
      priority: 'high',
      due: 'Today',
    },
    {
      id: 2,
      title: 'Approve Questions',
      description: '15 new questions in review queue',
      priority: 'medium',
      due: 'Tomorrow',
    },
    {
      id: 3,
      title: 'Schedule Parent Meeting',
      description: 'Discuss student performance',
      priority: 'low',
      due: 'This week',
    },
    {
      id: 4,
      title: 'Update Question Bank',
      description: 'Add new algebra questions',
      priority: 'medium',
      due: 'Today',
    },
  ];

  const recentResults = [
    { subject: 'Math', avgScore: 78, change: '+5%', color: 'bg-indigo-500/20 text-indigo-400' },
    { subject: 'Science', avgScore: 82, change: '+3%', color: 'bg-emerald-500/20 text-emerald-400' },
    { subject: 'History', avgScore: 65, change: '-2%', color: 'bg-amber-500/20 text-amber-400' },
    { subject: 'English', avgScore: 74, change: '+1%', color: 'bg-indigo-500/20 text-indigo-400' },
  ];

  const studentInsights = [
    { name: 'Alex Johnson', score: 92, trend: 'up', needsAttention: false },
    { name: 'Maria Garcia', score: 58, trend: 'down', needsAttention: true },
    { name: 'David Kim', score: 84, trend: 'up', needsAttention: false },
    { name: 'Sarah Wilson', score: 45, trend: 'down', needsAttention: true },
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'in-progress': return <Play size={16} className="text-emerald-400" />;
      case 'upcoming': return <Clock size={16} className="text-indigo-400" />;
      case 'completed': return <CheckCircle size={16} className="text-slate-400" />;
      default: return <AlertCircle size={16} className="text-slate-400" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'medium': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'low': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-slate-400 bg-slate-700 border-slate-600';
    }
  };

  const statsCards = [
    {
      title: 'Total Contestants',
      value: stats.contestants,
      icon: <Users size={24} className="text-indigo-400" />,
      change: '+12%',
      color: 'indigo'
    },
    {
      title: 'Questions Bank',
      value: stats.questions,
      icon: <FileText size={24} className="text-emerald-400" />,
      change: '+5%',
      color: 'emerald'
    },
    {
      title: 'Active Quizzes',
      value: stats.quizzes,
      icon: <Award size={24} className="text-amber-400" />,
      change: '+2',
      color: 'amber'
    },
    {
      title: 'Houses',
      value: stats.houses,
      icon: <TrendingUp size={24} className="text-purple-400" />,
      change: 'Stable',
      color: 'purple'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Load sample data (idempotent) */}
      {!loading && (
        <div className="flex justify-end">
          <button
            onClick={handleSeedDatabase}
            disabled={seeding}
            className="px-3 py-1.5 text-sm border border-slate-600 rounded-lg hover:bg-slate-700 transition-colors text-slate-300 disabled:opacity-50"
          >
            {seeding ? 'Loading…' : 'Load sample data'}
          </button>
        </div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card, index) => (
          <DashboardCard
            key={index}
            title={card.title}
            value={card.value}
            icon={card.icon}
            change={card.change}
            color={card.color}
          />
        ))}
      </div>

      {/* Today's Schedule Section - Dark Theme */}
      <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-600">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-50">Today's Schedule</h2>
              <p className="text-sm text-slate-300">Tuesday, November 19, 2024</p>
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-4 py-2 bg-indigo-500 text-slate-50 rounded-lg hover:bg-indigo-600 transition-colors text-sm font-medium">
                + Add Event
              </button>
              <button className="px-4 py-2 border border-slate-600 rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium">
                View Calendar
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {todaySchedule.map((item) => (
              <div key={item.id} className="border border-slate-600 rounded-lg p-4 hover:border-indigo-500/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 ${item.color} rounded-full`}></div>
                      <span className="text-sm font-medium text-slate-300">{item.subject}</span>
                    </div>
                    <h3 className="font-semibold text-slate-50 mt-2">{item.title}</h3>
                    <div className="flex items-center space-x-4 mt-3">
                      <div className="flex items-center space-x-1 text-sm text-slate-300">
                        <Clock size={14} />
                        <span>{item.time}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-slate-300">
                        <Users size={14} />
                        <span>{item.students} students</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(item.status)}
                    <span className="text-sm font-medium capitalize text-slate-300">{item.status}</span>
                  </div>
                </div>
                
                {item.status === 'in-progress' && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-300">Progress</span>
                      <span className="font-medium text-slate-50">{item.completed}/{item.students} completed</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(item.completed / item.students) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                <button className="mt-4 w-full py-2 border border-slate-600 rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium">
                  {item.status === 'in-progress' ? 'Monitor Live' : 'Prepare Quiz'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Actions - Dark Theme */}
        <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-600">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-50">Pending Actions</h2>
                <p className="text-sm text-slate-300">Tasks needing your attention</p>
              </div>
              <button className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">
                View all →
              </button>
            </div>

            <div className="space-y-4">
              {pendingActions.map((action) => (
                <div key={action.id} className="flex items-center justify-between p-3 border border-slate-600 rounded-lg hover:bg-slate-700 transition-colors">
                  <div className="flex items-start space-x-3">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      action.priority === 'high' ? 'bg-red-500' :
                      action.priority === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}></div>
                    <div>
                      <h4 className="font-medium text-slate-50">{action.title}</h4>
                      <p className="text-sm text-slate-300">{action.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(action.priority)}`}>
                          {action.priority} priority
                        </span>
                        <span className="text-xs text-slate-400">Due: {action.due}</span>
                      </div>
                    </div>
                  </div>
                  <button className="text-slate-400 hover:text-slate-50">
                    <ChevronRight size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Results - Dark Theme */}
        <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-600">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-50">Recent Results</h2>
                <p className="text-sm text-slate-300">Average scores by subject</p>
              </div>
              <button className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">
                Detailed Report →
              </button>
            </div>

            <div className="space-y-4">
              {recentResults.map((result, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${result.color}`}>
                      <span className="font-bold">{result.subject.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-50">{result.subject}</h4>
                      <p className="text-sm text-slate-300">24 quizzes completed</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <span className="text-2xl font-bold text-slate-50">{result.avgScore}%</span>
                      <span className={`text-sm font-medium ${result.change.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
                        {result.change}
                      </span>
                    </div>
                    <div className="w-32 bg-slate-700 rounded-full h-2 mt-2">
                      <div 
                        className="bg-indigo-500 h-2 rounded-full"
                        style={{ width: `${result.avgScore}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Student Insights - Dark Theme */}
            <div className="mt-8 pt-6 border-t border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-50">Student Insights</h3>
                <span className="text-sm text-slate-300">2 need attention</span>
              </div>
              
              <div className="space-y-3">
                {studentInsights.map((student, index) => (
                  <div key={index} className="flex items-center justify-between p-2 hover:bg-slate-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-slate-50">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-slate-50">{student.name}</h4>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-slate-400">Grade 7A</span>
                          {student.needsAttention && (
                            <span className="text-xs text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">
                              Needs help
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-slate-50">{student.score}%</span>
                      <TrendingUp size={16} className={student.trend === 'up' ? 'text-emerald-400' : 'text-red-400'} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
