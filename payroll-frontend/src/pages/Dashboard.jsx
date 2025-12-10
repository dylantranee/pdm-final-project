import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalEmployees: 0,
        activeContracts: 0,
        pendingPayrolls: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/dashboard/stats');
                setStats(response.data);
            } catch (error) {
                console.error("Error fetching dashboard stats:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const quickActions = [
        { 
            label: 'Run Payroll', 
            path: '/payrolls', 
            icon: '💰',
            description: 'Process payroll for current period',
            color: 'bg-green-500 hover:bg-green-600'
        },
        { 
            label: 'Manage Employees', 
            path: '/employees', 
            icon: '👥',
            description: 'View and manage employee records',
            color: 'bg-blue-500 hover:bg-blue-600'
        },
        { 
            label: 'View Payments', 
            path: '/payments', 
            icon: '💳',
            description: 'Track payment status and history',
            color: 'bg-purple-500 hover:bg-purple-600'
        },
        { 
            label: 'Settings', 
            path: '/settings', 
            icon: '⚙️',
            description: 'Configure system settings',
            color: 'bg-slate-500 hover:bg-slate-600'
        },
    ];

    return (
        <div>
            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-secondary">Dashboard</h1>
                <p className="text-slate-600 mt-2">Welcome to your Payroll Management System</p>
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
                <h2 className="text-xl font-semibold text-slate-700 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {quickActions.map((action) => (
                        <Link
                            key={action.path}
                            to={action.path}
                            className={`${action.color} text-white p-6 rounded-xl shadow-sm transition-all hover:shadow-md transform hover:-translate-y-1`}
                        >
                            <div className="text-3xl mb-2">{action.icon}</div>
                            <h3 className="text-lg font-semibold">{action.label}</h3>
                            <p className="text-sm opacity-90 mt-1">{action.description}</p>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="mb-8">
                <h2 className="text-xl font-semibold text-slate-700 mb-4">Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-semibold text-slate-700">Total Employees</h3>
                        <p className="text-3xl font-bold text-accent mt-2">
                            {loading ? '--' : stats.totalEmployees}
                        </p>
                        <p className="text-sm text-slate-500 mt-1">Active employees</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-semibold text-slate-700">Active Contracts</h3>
                        <p className="text-3xl font-bold text-accent mt-2">
                            {loading ? '--' : stats.activeContracts}
                        </p>
                        <p className="text-sm text-slate-500 mt-1">Current contracts</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-semibold text-slate-700">Pending Payrolls</h3>
                        <p className="text-3xl font-bold text-accent mt-2">
                            {loading ? '--' : stats.pendingPayrolls}
                        </p>
                        <p className="text-sm text-slate-500 mt-1">Awaiting processing</p>
                    </div>
                </div>
            </div>

            {/* Recent Activity Placeholder */}
            <div>
                <h2 className="text-xl font-semibold text-slate-700 mb-4">Recent Activity</h2>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <p className="text-slate-500 text-center py-8">No recent activity to display</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
