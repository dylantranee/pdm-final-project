import React, { useState } from 'react';
import DeductionTypes from './DeductionTypes';
import EarningTypes from './EarningTypes';
import Departments from './Departments';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('departments');

    const tabs = [
        { id: 'departments', label: 'Departments', component: Departments },
        { id: 'earning-types', label: 'Earning Types', component: EarningTypes },
        { id: 'deduction-types', label: 'Deduction Types', component: DeductionTypes },
    ];

    const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-secondary">Settings</h1>
                <p className="text-slate-600 mt-2">Manage your payroll system configuration</p>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200 mb-6">
                <nav className="-mb-px flex space-x-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                                py-4 px-1 border-b-2 font-medium text-sm transition-colors
                                ${activeTab === tab.id
                                    ? 'border-accent text-accent'
                                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                                }
                            `}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Tab Content */}
            <div>
                {ActiveComponent && <ActiveComponent />}
            </div>
        </div>
    );
};

export default Settings;
