// src/pages/Logs.jsx
import { useState } from 'react';
import { FileText, Search, Filter, Download, Activity, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';

export default function Logs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterSeverity, setFilterSeverity] = useState('All');

  // Sample log data
  const logs = [
    {
      id: 1,
      timestamp: '2024-02-16 14:32:15',
      type: 'Session',
      severity: 'info',
      device: 'NEB-001',
      patient: 'John Anderson',
      message: 'Treatment session completed successfully',
      duration: '15 min',
      details: 'Intensity: 65%, Duration: 15 minutes'
    },
    {
      id: 2,
      timestamp: '2024-02-16 14:15:08',
      type: 'Session',
      severity: 'info',
      device: 'NEB-002',
      patient: 'Sarah Williams',
      message: 'Treatment session started',
      duration: null,
      details: 'Intensity: 75%, Scheduled duration: 20 minutes'
    },
    {
      id: 3,
      timestamp: '2024-02-16 13:45:22',
      type: 'Alert',
      severity: 'warning',
      device: 'NEB-003',
      patient: null,
      message: 'Low battery warning',
      duration: null,
      details: 'Battery level: 25%, Immediate charging recommended'
    },
    {
      id: 4,
      timestamp: '2024-02-16 13:20:05',
      type: 'System',
      severity: 'success',
      device: 'NEB-001',
      patient: null,
      message: 'Firmware updated successfully',
      duration: null,
      details: 'Updated from v2.3.0 to v2.3.1'
    },
    {
      id: 5,
      timestamp: '2024-02-16 12:58:33',
      type: 'Session',
      severity: 'info',
      device: 'NEB-004',
      patient: 'Michael Chen',
      message: 'Treatment session completed successfully',
      duration: '20 min',
      details: 'Intensity: 60%, Duration: 20 minutes'
    },
    {
      id: 6,
      timestamp: '2024-02-16 12:30:12',
      type: 'Alert',
      severity: 'error',
      device: 'NEB-004',
      patient: null,
      message: 'Device connection lost',
      duration: null,
      details: 'Last seen: 2024-02-16 12:30:00, Automatic reconnect failed'
    },
    {
      id: 7,
      timestamp: '2024-02-16 11:45:55',
      type: 'Maintenance',
      severity: 'info',
      device: 'NEB-005',
      patient: null,
      message: 'Scheduled maintenance completed',
      duration: '45 min',
      details: 'Filter replaced, calibration performed'
    },
    {
      id: 8,
      timestamp: '2024-02-16 11:20:18',
      type: 'Session',
      severity: 'warning',
      device: 'NEB-002',
      patient: 'Emily Davis',
      message: 'Session interrupted by patient',
      duration: '8 min',
      details: 'Completed: 8/25 minutes, Reason: Patient discomfort'
    }
  ];

  const getSeverityIcon = (severity) => {
    switch(severity) {
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-600" strokeWidth={2.5} />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-orange-600" strokeWidth={2.5} />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" strokeWidth={2.5} />;
      default:
        return <Info className="w-5 h-5 text-blue-600" strokeWidth={2.5} />;
    }
  };

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'error':
        return 'bg-red-50 border-red-200/60';
      case 'warning':
        return 'bg-orange-50 border-orange-200/60';
      case 'success':
        return 'bg-green-50 border-green-200/60';
      default:
        return 'bg-blue-50 border-blue-200/60';
    }
  };

  const getTypeBadgeColor = (type) => {
    switch(type) {
      case 'Session':
        return 'bg-blue-50 text-blue-700 border-blue-200/60';
      case 'Alert':
        return 'bg-red-50 text-red-700 border-red-200/60';
      case 'Maintenance':
        return 'bg-purple-50 text-purple-700 border-purple-200/60';
      case 'System':
        return 'bg-slate-50 text-slate-700 border-slate-200/60';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200/60';
    }
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.device.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (log.patient && log.patient.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === 'All' || log.type === filterType;
    const matchesSeverity = filterSeverity === 'All' || log.severity === filterSeverity;
    return matchesSearch && matchesType && matchesSeverity;
  });

  const sessionLogs = logs.filter(l => l.type === 'Session').length;
  const alertLogs = logs.filter(l => l.type === 'Alert').length;
  const errorLogs = logs.filter(l => l.severity === 'error').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Activity Logs</h1>
            <p className="text-slate-600 text-sm">Monitor system events and alerts</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>

        {/* Stats Cards - Already clean! ✅ */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Logs</p>
                <p className="text-2xl font-bold text-slate-900">{logs.length}</p>
              </div>
              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Sessions</p>
                <p className="text-2xl font-bold text-slate-900">{sessionLogs}</p>
              </div>
              <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-green-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Alerts</p>
                <p className="text-2xl font-bold text-slate-900">{alertLogs}</p>
              </div>
              <div className="w-11 h-11 bg-orange-50 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Errors</p>
                <p className="text-2xl font-bold text-slate-900">{errorLogs}</p>
              </div>
              <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>
        </div>

        {/* Filters - Already matches Patients.jsx! ✅ */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search logs by message, device, or patient..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2.5 bg-white border border-slate-200/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all cursor-pointer"
            >
              <option>All</option>
              <option>Session</option>
              <option>Alert</option>
              <option>System</option>
              <option>Maintenance</option>
            </select>

            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-4 py-2.5 bg-white border border-slate-200/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all cursor-pointer"
            >
              <option>All</option>
              <option value="info">Info</option>
              <option value="success">Success</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
            </select>

            <button className="px-4 py-2.5 bg-white border border-slate-200/60 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2">
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">Filter</span>
            </button>
          </div>
        </div>

        {/* Logs List - Already clean! ✅ */}
        <div className="space-y-3">
          {filteredLogs.map((log) => (
            <div 
              key={log.id}
              className={`bg-white rounded-2xl p-5 border transition-all hover:shadow-lg hover:shadow-slate-900/5 ${getSeverityColor(log.severity)}`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0 mt-0.5">
                  {getSeverityIcon(log.severity)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-slate-900">{log.message}</h3>
                      <span className={`px-2.5 py-0.5 rounded-lg text-xs font-medium border ${getTypeBadgeColor(log.type)}`}>
                        {log.type}
                      </span>
                    </div>
                    <span className="text-sm text-slate-500 whitespace-nowrap">{log.timestamp}</span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-sm text-slate-600 mb-2">
                    <span><span className="font-medium">Device:</span> {log.device}</span>
                    {log.patient && (
                      <>
                        <span className="text-slate-300">•</span>
                        <span><span className="font-medium">Patient:</span> {log.patient}</span>
                      </>
                    )}
                    {log.duration && (
                      <>
                        <span className="text-slate-300">•</span>
                        <span><span className="font-medium">Duration:</span> {log.duration}</span>
                      </>
                    )}
                  </div>

                  <p className="text-sm text-slate-600">{log.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredLogs.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200/60">
            <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No logs found</h3>
            <p className="text-slate-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}