// src/pages/Dashboard.jsx
import { Link } from 'react-router-dom';
import { Users, CheckCircle, AlertTriangle, Calendar, Activity, ArrowRight, Clock, TrendingUp, Zap, Eye } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';

export default function Dashboard() {
  // Sample data
  const recentSessions = [
    { id: 1, patient: 'White Nig', room: 'A-101', time: '2h ago', status: 'Completed', device: 'NEB-001', intensity: 65 },
    { id: 2, patient: 'Eskosyow', room: 'B-203', time: '30m ago', status: 'Completed', device: 'NEB-002', intensity: 75 },
    { id: 3, patient: 'Proyi', room: 'A-105', time: 'Just now', status: 'In Progress', device: 'NEB-003', intensity: 60 }
  ];

  const upcomingSessions = [
    { id: 1, patient: 'Ji Cole', room: 'C-301', time: '2:00 PM', device: 'NEB-001' },
    { id: 2, patient: 'Sean Martin', room: 'B-210', time: '4:30 PM', device: 'NEB-002' },
    { id: 3, patient: 'Harold', room: 'A-108', time: '6:00 PM', device: 'NEB-003' }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Dashboard</h1>
          <p className="text-slate-600 text-sm">Welcome back! Here's what's happening today.</p>
        </div>

        {/* Stats Grid - Clean White Cards (Matches Patients.jsx) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Patients */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Patients</p>
                <p className="text-2xl font-bold text-slate-900">12</p>
              </div>
              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          {/* Active Today */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Active Today</p>
                <p className="text-2xl font-bold text-slate-900">8</p>
              </div>
              <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          {/* High Priority */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">High Priority</p>
                <p className="text-2xl font-bold text-slate-900">3</p>
              </div>
              <div className="w-11 h-11 bg-orange-50 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/patients"
            className="group bg-white rounded-2xl p-5 border border-slate-200/60 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/5 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                <Users className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" strokeWidth={2.5} />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">Patients</h3>
            <p className="text-sm text-slate-600">Manage records</p>
          </Link>

          <Link
            to="/schedules"
            className="group bg-white rounded-2xl p-5 border border-slate-200/60 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-500/5 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 bg-purple-50 rounded-xl flex items-center justify-center group-hover:bg-purple-500 transition-colors">
                <Calendar className="w-5 h-5 text-purple-600 group-hover:text-white transition-colors" strokeWidth={2.5} />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">Schedules</h3>
            <p className="text-sm text-slate-600">View timeline</p>
          </Link>

          <Link
            to="/devices"
            className="group bg-white rounded-2xl p-5 border border-slate-200/60 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-500/5 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 bg-cyan-50 rounded-xl flex items-center justify-center group-hover:bg-cyan-500 transition-colors">
                <Activity className="w-5 h-5 text-cyan-600 group-hover:text-white transition-colors" strokeWidth={2.5} />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">Devices</h3>
            <p className="text-sm text-slate-600">Monitor status</p>
          </Link>

          <Link
            to="/logs"
            className="group bg-white rounded-2xl p-5 border border-slate-200/60 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-500/5 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-slate-500 transition-colors">
                <TrendingUp className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" strokeWidth={2.5} />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">Activity Logs</h3>
            <p className="text-sm text-slate-600">View events</p>
          </Link>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - Sessions */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Recent Sessions */}
            <div className="bg-white rounded-2xl border border-slate-200/60">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-slate-900">Recent Sessions</h2>
                  <p className="text-sm text-slate-600 mt-0.5">Latest treatment activities</p>
                </div>
                <Link to="/schedules" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="p-5 space-y-3">
                {recentSessions.map((session) => (
                  <div key={session.id} className="group flex items-center gap-4 p-4 bg-slate-50/50 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/60 transition-all">
                    <div className="relative">
                      <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                        {session.patient.split(' ').map(n => n[0]).join('')}
                      </div>
                      {session.status === 'In Progress' && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-slate-900">{session.patient}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-sm text-slate-600">Room {session.room}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-sm text-slate-600">{session.device}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-sm text-slate-600">{session.intensity}% intensity</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                        session.status === 'Completed' 
                          ? 'bg-green-50 text-green-700 border-green-200/60' 
                          : 'bg-blue-50 text-blue-700 border-blue-200/60'
                      }`}>
                        {session.status}
                      </span>
                      <span className="text-sm text-slate-500">{session.time}</span>
                      <Eye className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Sessions */}
            <div className="bg-white rounded-2xl border border-slate-200/60">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-slate-900">Upcoming Sessions</h2>
                  <p className="text-sm text-slate-600 mt-0.5">Scheduled treatments</p>
                </div>
                <Link to="/schedules" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  View schedule <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="p-5 space-y-3">
                {upcomingSessions.map((session) => (
                  <div key={session.id} className="flex items-center gap-4 p-4 bg-slate-50/50 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/60 transition-all">
                    <div className="flex items-center justify-center w-16 px-3 py-2 bg-purple-50 rounded-lg border border-purple-100/60">
                      <div className="text-center">
                        <Clock className="w-4 h-4 text-purple-600 mx-auto mb-0.5" />
                        <span className="text-xs font-medium text-purple-900">{session.time}</span>
                      </div>
                    </div>
                    <div className="w-11 h-11 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                      {session.patient.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900">{session.patient}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-sm text-slate-600">Room {session.room}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-sm text-slate-600">{session.device}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Metrics */}
          <div className="space-y-6">
            
            {/* Today's Metrics */}
            <div className="bg-white rounded-2xl border border-slate-200/60">
              <div className="p-5 border-b border-slate-100">
                <h2 className="font-semibold text-slate-900">Today's Metrics</h2>
                <p className="text-sm text-slate-600 mt-0.5">Real-time statistics</p>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200/60 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Activity className="w-5 h-5 text-blue-600" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-0.5">Total Sessions</p>
                      <p className="text-lg font-bold text-slate-900">18</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200/60 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-0.5">Completed</p>
                      <p className="text-lg font-bold text-slate-900">15</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200/60 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-purple-600" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-0.5">Avg Duration</p>
                      <p className="text-lg font-bold text-slate-900">18 min</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200/60 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-cyan-50 rounded-lg flex items-center justify-center">
                      <Zap className="w-5 h-5 text-cyan-600" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-0.5">Devices Active</p>
                      <p className="text-lg font-bold text-slate-900">4/6</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* System Health */}
            <div className="bg-white rounded-2xl border border-slate-200/60">
              <div className="p-5 border-b border-slate-100">
                <h2 className="font-semibold text-slate-900">System Health</h2>
                <p className="text-sm text-slate-600 mt-0.5">Performance overview</p>
              </div>
              <div className="p-5 space-y-5">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">Server Uptime</span>
                    <span className="text-sm font-bold text-green-600">99.8%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[99.8%] rounded-full transition-all"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">Connectivity</span>
                    <span className="text-sm font-bold text-blue-600">83%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[83%] rounded-full transition-all"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">Avg Battery</span>
                    <span className="text-sm font-bold text-cyan-600">72%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 w-[72%] rounded-full transition-all"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}