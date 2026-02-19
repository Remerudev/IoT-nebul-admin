// src/pages/Schedules.jsx
import { useState } from 'react';
import { Calendar, Clock, Plus, ChevronLeft, ChevronRight, Filter, Activity, MoreVertical } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';

export default function Schedules() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);

  // Sample schedule data
  const schedules = [
    {
      id: 1,
      patientName: 'White nig',
      room: 'A-101',
      time: '08:00 AM',
      duration: '15 min',
      device: 'NEB-001',
      status: 'Completed',
      intensity: 65,
      notes: 'Morning treatment'
    },
    {
      id: 2,
      patientName: 'Eskosyow',
      room: 'B-203',
      time: '09:30 AM',
      duration: '20 min',
      device: 'NEB-002',
      status: 'Completed',
      intensity: 75,
      notes: 'Post-breakfast session'
    },
    {
      id: 3,
      patientName: 'Proyi',
      room: 'A-105',
      time: '11:00 AM',
      duration: '15 min',
      device: 'NEB-001',
      status: 'In Progress',
      intensity: 60,
      notes: 'Mid-morning treatment'
    },
    {
      id: 4,
      patientName: 'Ji Cole',
      room: 'C-301',
      time: '02:00 PM',
      duration: '25 min',
      device: 'NEB-003',
      status: 'Scheduled',
      intensity: 80,
      notes: 'Afternoon session'
    },
    {
      id: 5,
      patientName: 'Sean Martin',
      room: 'B-210',
      time: '04:30 PM',
      duration: '20 min',
      device: 'NEB-002',
      status: 'Scheduled',
      intensity: 70,
      notes: 'Evening treatment'
    },
    {
      id: 6,
      patientName: 'Harold',
      room: 'A-108',
      time: '06:00 PM',
      duration: '15 min',
      device: 'NEB-001',
      status: 'Scheduled',
      intensity: 55,
      notes: 'Pre-dinner session'
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'bg-green-50 text-green-700 border-green-200/60';
      case 'In Progress': return 'bg-blue-50 text-blue-700 border-blue-200/60';
      case 'Scheduled': return 'bg-purple-50 text-purple-700 border-purple-200/60';
      case 'Missed': return 'bg-red-50 text-red-700 border-red-200/60';
      default: return 'bg-slate-50 text-slate-700 border-slate-200/60';
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const changeDate = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Treatment Schedules</h1>
            <p className="text-slate-600 text-sm">Manage and monitor nebulizer sessions</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Schedule</span>
          </button>
        </div>

        {/* Stats Cards - Already clean! ✅ */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Today's Sessions</p>
                <p className="text-2xl font-bold text-slate-900">18</p>
              </div>
              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Completed</p>
                <p className="text-2xl font-bold text-slate-900">12</p>
              </div>
              <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-green-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">In Progress</p>
                <p className="text-2xl font-bold text-slate-900">2</p>
              </div>
              <div className="w-11 h-11 bg-cyan-50 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-cyan-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Upcoming</p>
                <p className="text-2xl font-bold text-slate-900">4</p>
              </div>
              <div className="w-11 h-11 bg-purple-50 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>
        </div>

        {/* Calendar Header */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Date Navigation */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => changeDate(-1)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-slate-600" />
              </button>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{formatDate(selectedDate)}</h2>
                <p className="text-sm text-slate-600">6 sessions scheduled</p>
              </div>
              <button 
                onClick={() => changeDate(1)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Actions */}
            <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl transition-all flex items-center gap-2 font-medium text-sm">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* Timeline View */}
        <div className="bg-white rounded-2xl border border-slate-200/60">
          <div className="p-5 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">Today's Timeline</h3>
            <p className="text-sm text-slate-600 mt-0.5">Scheduled treatment sessions</p>
          </div>
          
          <div className="p-5 space-y-4">
            {schedules.map((schedule, index) => (
              <div key={schedule.id} className="relative">
                {/* Timeline line */}
                {index !== schedules.length - 1 && (
                  <div className="absolute left-[18px] top-14 bottom-0 w-px bg-slate-200"></div>
                )}
                
                <div className="flex gap-5">
                  {/* Time indicator */}
                  <div className="flex-shrink-0 w-24 pt-1">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        schedule.status === 'Completed' ? 'bg-green-500' :
                        schedule.status === 'In Progress' ? 'bg-blue-500 animate-pulse' :
                        'bg-slate-300'
                      }`}></div>
                      <span className="text-sm font-medium text-slate-700">{schedule.time}</span>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 bg-slate-50/50 rounded-xl p-4 border border-slate-200/60 hover:border-slate-300 hover:bg-white transition-all group">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                          {schedule.patientName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900">{schedule.patientName}</h4>
                          <div className="flex items-center gap-2 mt-0.5 text-sm text-slate-600">
                            <span>Room {schedule.room}</span>
                            <span className="text-slate-300">•</span>
                            <span>{schedule.device}</span>
                            <span className="text-slate-300">•</span>
                            <span>{schedule.duration}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${getStatusColor(schedule.status)}`}>
                          {schedule.status}
                        </span>
                        <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                          <MoreVertical className="w-4 h-4 text-slate-600" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-sm">
                      <div>
                        <span className="text-slate-600">Intensity:</span>
                        <span className="ml-2 font-semibold text-slate-900">{schedule.intensity}%</span>
                      </div>
                      {schedule.notes && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-600 italic">{schedule.notes}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Schedule Modal - Already matches Patients.jsx! ✅ */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-xl font-bold text-slate-900">Schedule New Session</h2>
                <p className="text-sm text-slate-600 mt-1">Enter session details below</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-2">Patient</label>
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all">
                      <option>Select a patient...</option>
                      <option>John Anderson - A-101</option>
                      <option>Sarah Williams - B-203</option>
                      <option>Michael Chen - A-105</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Date</label>
                    <input type="date" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Time</label>
                    <input type="time" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Duration (minutes)</label>
                    <input type="number" placeholder="15" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Device</label>
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all">
                      <option>NEB-001</option>
                      <option>NEB-002</option>
                      <option>NEB-003</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Intensity (%)</label>
                    <input type="number" placeholder="65" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-2">Notes</label>
                    <textarea rows="3" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all resize-none" placeholder="Additional notes..."></textarea>
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 flex gap-3 justify-end">
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                >
                  Schedule Session
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}