import React from 'react';

const Dashboard = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-700">Total Employees</h3>
                <p className="text-3xl font-bold text-accent mt-2">--</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-700">Active Contracts</h3>
                <p className="text-3xl font-bold text-accent mt-2">--</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-700">Pending Payrolls</h3>
                <p className="text-3xl font-bold text-accent mt-2">--</p>
            </div>
        </div>
    );
};

export default Dashboard;
