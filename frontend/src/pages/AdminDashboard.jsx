import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { UserGroupIcon, ShieldExclamationIcon, CheckBadgeIcon, ChartBarIcon, BellAlertIcon } from '@heroicons/react/24/outline';

const AdminDashboard = () => {
  const { t } = useLanguage();
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
      total_voters: "Loading...",
      total_candidates: "Loading...",
      active_elections: "-",
      compliance_alerts: 0
  });
  const [notificationMsg, setNotificationMsg] = useState("");

  useEffect(() => {
    // Fetch mock data
    fetch('http://localhost:8080/api/dashboard/admin/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Error fetching users:", err));

    fetch('http://localhost:8080/api/dashboard/admin/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Error fetching stats:", err));
  }, []);

  const toggleVerification = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'Verified' ? 'Pending Verification' : 'Verified' } : u));
  };

  const handleSendNotification = () => {
      if(!notificationMsg) return;
      alert(`System Notification Sent: ${notificationMsg}`);
      setNotificationMsg("");
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <ShieldExclamationIcon className="w-8 h-8 text-primary" />
        {t('admin_panel')} (ECI Command Center)
      </h2>

      {/* DATA VISUALIZATION - Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-green-500 to-green-700 text-white border-none shadow-lg shadow-green-500/20">
          <h3 className="text-lg font-medium opacity-90">Total Registered Voters</h3>
          <p className="text-4xl font-bold mt-2">{stats.total_voters}</p>
        </div>
        <div className="card bg-gradient-to-br from-orange-400 to-orange-600 text-white border-none shadow-lg shadow-orange-500/20">
          <h3 className="text-lg font-medium opacity-90">Total Candidates</h3>
          <p className="text-4xl font-bold mt-2">{stats.total_candidates}</p>
        </div>
        <div className="card bg-gradient-to-br from-blue-500 to-blue-700 text-white border-none shadow-lg shadow-blue-500/20">
          <h3 className="text-lg font-medium opacity-90">Active Elections</h3>
          <p className="text-4xl font-bold mt-2">{stats.active_elections}</p>
        </div>
        <div className="card bg-gradient-to-br from-red-500 to-red-700 text-white border-none shadow-lg shadow-red-500/20">
          <h3 className="text-lg font-medium opacity-90">Compliance Alerts</h3>
          <p className="text-4xl font-bold mt-2">{stats.compliance_alerts}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
              {/* USER MANAGEMENT & CANDIDATE APPROVAL */}
              <div className="card overflow-hidden p-0">
                <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <UserGroupIcon className="w-6 h-6 text-primary" />
                    Global User Management
                  </h3>
                </div>
                
                <div className="overflow-x-auto max-h-[500px]">
                  <table className="w-full text-left border-collapse relative">
                    <thead className="sticky top-0 bg-white dark:bg-gray-900 z-10 shadow-sm">
                      <tr className="text-sm">
                        <th className="p-4 font-semibold">User ID</th>
                        <th className="p-4 font-semibold">Name</th>
                        <th className="p-4 font-semibold">Role</th>
                        <th className="p-4 font-semibold">Status</th>
                        <th className="p-4 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {users.length === 0 ? (
                          <tr><td colSpan="5" className="p-8 text-center text-gray-500">Loading users...</td></tr>
                      ) : (
                          users.map(user => (
                            <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                              <td className="p-4 text-xs font-mono text-gray-500">{user.id}</td>
                              <td className="p-4 font-medium">{user.name}</td>
                              <td className="p-4">
                                  <span className={`text-xs px-2 py-1 rounded-full ${user.role === 'Candidate' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
                                      {user.role}
                                  </span>
                              </td>
                              <td className="p-4">
                                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'Verified' || user.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                                  {user.status}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                {user.role === 'Candidate' ? (
                                    <button 
                                      onClick={() => toggleVerification(user.id)}
                                      className={`text-sm font-medium ${user.status === 'Verified' ? 'text-red-600 hover:text-red-800' : 'text-primary hover:text-green-800'}`}
                                    >
                                      {user.status === 'Verified' ? 'Revoke' : 'Approve'}
                                    </button>
                                ) : (
                                    <span className="text-gray-400 text-sm">N/A</span>
                                )}
                              </td>
                            </tr>
                          ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
          </div>

          <div className="space-y-8">
              {/* COMPLIANCE MONITORING */}
              <div className="card">
                  <h3 className="text-xl font-bold border-b pb-2 dark:border-gray-700 flex items-center gap-2">
                      <ChartBarIcon className="w-6 h-6 text-red-500" />
                      Compliance Monitor
                  </h3>
                  <div className="mt-4 space-y-4">
                      {/* Mock Data for compliance issues */}
                      <div className="p-3 border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800 rounded-lg">
                          <div className="flex justify-between mb-1">
                              <span className="font-bold text-red-800 dark:text-red-400 text-sm">C-9842 (V. Singh)</span>
                              <span className="text-xs bg-red-200 text-red-800 px-2 rounded-full">Pending</span>
                          </div>
                          <p className="text-xs text-red-600 dark:text-red-300">Misleading claim detected in uploaded manifesto short.</p>
                      </div>
                      
                      <div className="p-3 border border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800 rounded-lg">
                          <div className="flex justify-between mb-1">
                              <span className="font-bold text-green-800 dark:text-green-400 text-sm">C-1124 (M. Vel)</span>
                              <span className="text-xs bg-green-200 text-green-800 px-2 rounded-full">Resolved</span>
                          </div>
                          <p className="text-xs text-green-600 dark:text-green-300">AI missing label added manually.</p>
                      </div>
                  </div>
              </div>

              {/* NOTIFICATIONS SYSTEM */}
              <div className="card">
                  <h3 className="text-xl font-bold border-b pb-2 dark:border-gray-700 flex items-center gap-2">
                      <BellAlertIcon className="w-6 h-6 text-primary" />
                      Global Notifications
                  </h3>
                  <div className="mt-4">
                      <label className="block text-sm text-gray-500 mb-2">Send alert to all users/candidates</label>
                      <textarea 
                          className="input-field h-24 resize-none mb-3" 
                          placeholder="e.g., Code of conduct goes into effect tomorrow..."
                          value={notificationMsg}
                          onChange={(e) => setNotificationMsg(e.target.value)}
                      ></textarea>
                      <button onClick={handleSendNotification} className="btn-primary w-full py-2 text-sm">Push Alert</button>
                  </div>
              </div>
          </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
