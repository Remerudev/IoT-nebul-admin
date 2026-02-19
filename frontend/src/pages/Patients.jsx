// src/pages/Patients.jsx
import { useState, useEffect } from 'react';
import { Users, Search, Plus, Edit2, Trash2, Phone, Mail, Calendar, Activity, Filter, MoreVertical, Eye } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  // UI state
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');

  useEffect(() => {
    fetch('http://localhost:5000/api/admin/patients')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data) => {
        setPatients(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading patients:', err);
        setLoading(false);
      });
  }, []);

  const filteredPatients = patients.filter((patient) => {
    const lower = searchTerm.toLowerCase();
    const name = (patient.name || '').toLowerCase();
    const room = (patient.room || '').toLowerCase();
    const contact = (patient.contact || patient.email || '').toLowerCase();
    const matchesSearch = name.includes(lower) || room.includes(lower) || contact.includes(lower);
    const status = patient.status || (patient.isActive ? 'Active' : 'Inactive') || 'Active';
    const matchesFilter = selectedFilter === 'All' || status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getPriorityColor = (priorityOrPatient) => {
    const priority = typeof priorityOrPatient === 'string' ? priorityOrPatient : (priorityOrPatient.priority || (priorityOrPatient.isPriority ? 'High' : 'Normal'));
    switch (priority) {
      case 'Critical':
        return 'bg-red-50 text-red-700 border-red-200/60';
      case 'High':
        return 'bg-orange-50 text-orange-700 border-orange-200/60';
      default:
        return 'bg-green-50 text-green-700 border-green-200/60';
    }
  };

  const getStatusColor = (statusOrPatient) => {
    const status = typeof statusOrPatient === 'string' ? statusOrPatient : (statusOrPatient.status || (statusOrPatient.isActive ? 'Active' : 'Inactive'));
    return status === 'Active'
      ? 'bg-green-50 text-green-700 border-green-200/60'
      : 'bg-slate-50 text-slate-600 border-slate-200/60';
  };

  const totalPatients = patients.length;
  const activeCount = patients.filter((p) => (p.status || (p.isActive ? 'Active' : 'Inactive')) === 'Active').length;
  const criticalCount = patients.filter((p) => (p.priority === 'Critical' || p.isPriority === 'critical')).length || 0;
  const avgSessions = patients.length ? Math.round(patients.reduce((s, p) => s + (p.totalSessions || 0), 0) / patients.length) : 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Patients</h1>
            <p className="text-slate-600 text-sm">Manage and monitor patient records</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Patient</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Patients</p>
                <p className="text-2xl font-bold text-slate-900">{totalPatients}</p>
              </div>
              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Active</p>
                <p className="text-2xl font-bold text-slate-900">{activeCount}</p>
              </div>
              <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-green-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Critical</p>
                <p className="text-2xl font-bold text-slate-900">{criticalCount}</p>
              </div>
              <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-red-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Avg Sessions</p>
                <p className="text-2xl font-bold text-slate-900">{avgSessions}</p>
              </div>
              <div className="w-11 h-11 bg-purple-50 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search patients by name or room..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-4 py-2.5 bg-white border border-slate-200/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all cursor-pointer"
            >
              <option>All</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <button className="px-4 py-2.5 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2">
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">Filter</span>
            </button>
          </div>
        </div>

        {/* Patients List */}
        <div className="space-y-3">
          {loading ? (
            <div className="flex justify-center items-center h-64 bg-white rounded-xl shadow-sm">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-500 mb-3"></div>
                <p className="text-gray-500">Loading patient data...</p>
              </div>
            </div>
          ) : filteredPatients.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="text-5xl mb-4 text-gray-300">📋</div>
              <h3 className="text-lg font-medium text-gray-700">No patients found</h3>
              <p className="text-gray-500 mt-2 max-w-md text-center">
                Add a patient record in the database or through the admin form to get started.
              </p>
            </div>
          ) : (
            filteredPatients.map((patient) => (
              <div
                key={patient._id || patient.id}
                className="group bg-white rounded-2xl p-5 border border-slate-200/60 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Avatar and Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                        {(patient.name || '').split(' ').map((n) => n[0]).join('')}
                      </div>
                      {((patient.status || (patient.isActive ? 'Active' : 'Inactive')) === 'Active') && (
                        <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-slate-900">{patient.name}</h3>
                        <span className={`px-2.5 py-0.5 rounded-lg text-xs font-medium border ${getStatusColor(patient)}`}>
                          {patient.status || (patient.isActive ? 'Active' : 'Inactive')}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-lg text-xs font-medium border ${getPriorityColor(patient)}`}>
                          {patient.priority || (patient.isPriority ? 'High' : 'Normal')}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm text-slate-600">
                        <span>Age: {patient.age ?? '—'}</span>
                        <span className="text-slate-300">•</span>
                        <span>Room: {patient.room ?? '—'}</span>
                        <span className="text-slate-300">•</span>
                        <span>{patient.condition || patient.medicalCondition || '—'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-6 px-4 lg:border-l border-slate-100">
                    <div className="text-center">
                      <p className="text-xl font-bold text-slate-900">{patient.totalSessions || 0}</p>
                      <p className="text-xs text-slate-600">Sessions</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-slate-900">{patient.lastSession || '—'}</p>
                      <p className="text-xs text-slate-600">Last Session</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                      <Eye className="w-4 h-4 text-slate-600" />
                    </button>
                    <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                      <Phone className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                      <Mail className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-slate-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Add Patient Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-xl font-bold text-slate-900">Add New Patient</h2>
                <p className="text-sm text-slate-600 mt-1">Enter patient information below</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Age</label>
                    <input type="number" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Room Number</label>
                    <input type="text" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Condition</label>
                    <input type="text" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Phone</label>
                    <input type="tel" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Email</label>
                    <input type="email" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Priority</label>
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all">
                      <option>Normal</option>
                      <option>High</option>
                      <option>Critical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">Status</label>
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all">
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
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
                  Add Patient
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}