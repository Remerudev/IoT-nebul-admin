// src/pages/Devices.jsx
import { useState } from 'react';
import { Activity, Wifi, WifiOff, Battery, AlertCircle, Settings, Power, RefreshCw, Zap, MoreVertical } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';

export default function Devices() {
  const [selectedDevice, setSelectedDevice] = useState(null);

  // Sample device data
  const devices = [
    {
      id: 1,
      name: 'NEB-001',
      status: 'Active',
      location: 'Ward A',
      battery: 85,
      connected: true,
      lastMaintenance: '2024-01-15',
      totalRuntime: '342 hrs',
      sessionsToday: 8,
      currentPatient: 'John Anderson',
      firmware: 'v2.3.1',
      signal: 95,
      temperature: 22
    },
    {
      id: 2,
      name: 'NEB-002',
      status: 'Active',
      location: 'Ward B',
      battery: 92,
      connected: true,
      lastMaintenance: '2024-01-20',
      totalRuntime: '278 hrs',
      sessionsToday: 6,
      currentPatient: 'Sarah Williams',
      firmware: 'v2.3.1',
      signal: 88,
      temperature: 23
    },
    {
      id: 3,
      name: 'NEB-003',
      status: 'Idle',
      location: 'Ward C',
      battery: 45,
      connected: true,
      lastMaintenance: '2024-01-10',
      totalRuntime: '425 hrs',
      sessionsToday: 4,
      currentPatient: null,
      firmware: 'v2.3.0',
      signal: 76,
      temperature: 21
    },
    {
      id: 4,
      name: 'NEB-004',
      status: 'Offline',
      location: 'Ward A',
      battery: 12,
      connected: false,
      lastMaintenance: '2024-01-05',
      totalRuntime: '512 hrs',
      sessionsToday: 0,
      currentPatient: null,
      firmware: 'v2.2.5',
      signal: 0,
      temperature: null
    },
    {
      id: 5,
      name: 'NEB-005',
      status: 'Maintenance',
      location: 'Service Room',
      battery: 100,
      connected: false,
      lastMaintenance: '2024-02-16',
      totalRuntime: '189 hrs',
      sessionsToday: 0,
      currentPatient: null,
      firmware: 'v2.3.1',
      signal: 0,
      temperature: null
    },
    {
      id: 6,
      name: 'NEB-006',
      status: 'Idle',
      location: 'Ward D',
      battery: 68,
      connected: true,
      lastMaintenance: '2024-01-18',
      totalRuntime: '301 hrs',
      sessionsToday: 5,
      currentPatient: null,
      firmware: 'v2.3.1',
      signal: 92,
      temperature: 22
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-green-50 text-green-700 border-green-200/60';
      case 'Idle': return 'bg-blue-50 text-blue-700 border-blue-200/60';
      case 'Offline': return 'bg-red-50 text-red-700 border-red-200/60';
      case 'Maintenance': return 'bg-orange-50 text-orange-700 border-orange-200/60';
      default: return 'bg-slate-50 text-slate-700 border-slate-200/60';
    }
  };

  const getBatteryColor = (battery) => {
    if (battery > 60) return 'text-green-600';
    if (battery > 30) return 'text-orange-600';
    return 'text-red-600';
  };

  const activeDevices = devices.filter(d => d.status === 'Active').length;
  const offlineDevices = devices.filter(d => d.status === 'Offline').length;
  const avgBattery = Math.round(devices.reduce((sum, d) => sum + d.battery, 0) / devices.length);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Devices</h1>
          <p className="text-slate-600 text-sm">Monitor and manage nebulizer devices</p>
        </div>

        {/* Stats Cards - Already clean! ✅ */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Devices</p>
                <p className="text-2xl font-bold text-slate-900">{devices.length}</p>
              </div>
              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Active Now</p>
                <p className="text-2xl font-bold text-slate-900">{activeDevices}</p>
              </div>
              <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center">
                <Power className="w-5 h-5 text-green-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Offline</p>
                <p className="text-2xl font-bold text-slate-900">{offlineDevices}</p>
              </div>
              <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center">
                <WifiOff className="w-5 h-5 text-red-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Avg Battery</p>
                <p className="text-2xl font-bold text-slate-900">{avgBattery}%</p>
              </div>
              <div className="w-11 h-11 bg-purple-50 rounded-xl flex items-center justify-center">
                <Battery className="w-5 h-5 text-purple-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>
        </div>

        {/* Devices Grid - Already matches Patients style! ✅ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {devices.map((device) => (
            <div
              key={device.id}
              onClick={() => setSelectedDevice(device)}
              className="group bg-white rounded-2xl p-5 border border-slate-200/60 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5 transition-all cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                    device.status === 'Active' ? 'bg-gradient-to-br from-green-400 to-emerald-500' :
                    device.status === 'Idle' ? 'bg-gradient-to-br from-blue-400 to-cyan-500' :
                    device.status === 'Offline' ? 'bg-slate-300' :
                    'bg-gradient-to-br from-orange-400 to-orange-500'
                  } shadow-sm`}>
                    <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{device.name}</h3>
                    <p className="text-sm text-slate-600">{device.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${getStatusColor(device.status)}`}>
                    {device.status}
                  </span>
                  <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                    <MoreVertical className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
              </div>

              {/* Status Indicators */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {/* Battery */}
                <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-lg">
                  <Battery className={`w-4 h-4 ${getBatteryColor(device.battery)}`} strokeWidth={2.5} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-600">Battery</p>
                    <p className="text-sm font-semibold text-slate-900">{device.battery}%</p>
                  </div>
                </div>

                {/* Connection */}
                <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-lg">
                  {device.connected ? (
                    <Wifi className="w-4 h-4 text-green-600" strokeWidth={2.5} />
                  ) : (
                    <WifiOff className="w-4 h-4 text-red-600" strokeWidth={2.5} />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-600">Signal</p>
                    <p className="text-sm font-semibold text-slate-900">{device.signal}%</p>
                  </div>
                </div>

                {/* Temperature */}
                <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-lg">
                  <Zap className="w-4 h-4 text-blue-600" strokeWidth={2.5} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-600">Temp</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {device.temperature ? `${device.temperature}°` : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Current Patient */}
              {device.currentPatient && (
                <div className="mb-4 p-3 bg-blue-50 rounded-xl border border-blue-200/60">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-600 animate-pulse" strokeWidth={2.5} />
                    <p className="text-sm font-medium text-blue-800">
                      In use: {device.currentPatient}
                    </p>
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 py-3 border-t border-slate-100">
                <div>
                  <p className="text-xs text-slate-600 mb-0.5">Today</p>
                  <p className="text-base font-semibold text-slate-900">{device.sessionsToday}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-0.5">Runtime</p>
                  <p className="text-base font-semibold text-slate-900">{device.totalRuntime}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-0.5">Version</p>
                  <p className="text-base font-semibold text-slate-900">{device.firmware}</p>
                </div>
              </div>

              {/* Maintenance Warning */}
              {device.battery < 30 && device.status !== 'Maintenance' && (
                <div className="mt-3 flex items-center gap-2 text-orange-600 text-xs bg-orange-50 px-3 py-2 rounded-lg border border-orange-200/60">
                  <AlertCircle className="w-4 h-4" strokeWidth={2.5} />
                  <span className="font-medium">Low battery - charge soon</span>
                </div>
              )}

              {/* Actions */}
              <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg transition-colors text-sm font-medium">
                  <RefreshCw className="w-4 h-4" />
                  Restart
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg transition-colors text-sm font-medium">
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Device Detail Modal - Already matches Patients.jsx! ✅ */}
        {selectedDevice && (
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{selectedDevice.name}</h2>
                    <p className="text-sm text-slate-600 mt-0.5">{selectedDevice.location}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedDevice(null)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6">
                {/* Status Overview */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-600 mb-1">Status</p>
                    <p className="text-base font-semibold text-slate-900">{selectedDevice.status}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-600 mb-1">Battery</p>
                    <p className="text-base font-semibold text-slate-900">{selectedDevice.battery}%</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-600 mb-1">Signal</p>
                    <p className="text-base font-semibold text-slate-900">{selectedDevice.signal}%</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-600 mb-1">Temperature</p>
                    <p className="text-base font-semibold text-slate-900">
                      {selectedDevice.temperature ? `${selectedDevice.temperature}°C` : 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Detailed Info */}
                <div className="space-y-3">
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <h3 className="text-sm font-semibold text-slate-900 mb-3">Device Information</h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-slate-600">Firmware:</span>
                        <span className="ml-2 font-medium text-slate-900">{selectedDevice.firmware}</span>
                      </div>
                      <div>
                        <span className="text-slate-600">Last Maintenance:</span>
                        <span className="ml-2 font-medium text-slate-900">{selectedDevice.lastMaintenance}</span>
                      </div>
                      <div>
                        <span className="text-slate-600">Total Runtime:</span>
                        <span className="ml-2 font-medium text-slate-900">{selectedDevice.totalRuntime}</span>
                      </div>
                      <div>
                        <span className="text-slate-600">Sessions Today:</span>
                        <span className="ml-2 font-medium text-slate-900">{selectedDevice.sessionsToday}</span>
                      </div>
                    </div>
                  </div>

                  {selectedDevice.currentPatient && (
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-200/60">
                      <h3 className="text-sm font-semibold text-blue-900 mb-1">Current Session</h3>
                      <p className="text-sm text-blue-700">Patient: {selectedDevice.currentPatient}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 border-t border-slate-100 flex gap-3 justify-end">
                <button className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-all">
                  Run Diagnostics
                </button>
                <button className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all">
                  Update Firmware
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}