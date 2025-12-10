import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import EmployeeOverview from '../components/EmployeeOverview';
import EmployeeContracts from '../components/EmployeeContracts';

const EmployeeProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await api.get(`/employees/${id}`);
                setEmployee(response.data);
            } catch (err) {
                console.error('Error fetching employee:', err);
                setError(err.message || 'Failed to load employee');
            } finally {
                setLoading(false);
            }
        };
        fetchEmployee();
    }, [id]);

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'contracts', label: 'Contracts' },
    ];

    if (loading) {
        return (
            <div className="text-center py-10">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
                <p className="mt-2 text-slate-600">Loading employee profile...</p>
            </div>
        );
    }

    if (error || !employee) {
        return (
            <div className="text-center py-10">
                <p className="text-red-500">Error: {error || 'Employee not found'}</p>
                <button
                    onClick={() => navigate('/employees')}
                    className="mt-4 text-accent hover:underline"
                >
                    ← Back to Employees
                </button>
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <div className="mb-6 flex justify-between items-start">
                <div>
                    <button
                        onClick={() => navigate('/employees')}
                        className="text-accent hover:underline mb-2 flex items-center gap-1"
                    >
                        ← Back to Employees
                    </button>
                    <h1 className="text-3xl font-bold text-secondary">
                        {employee.firstName} {employee.middleName || ''} {employee.lastName}
                    </h1>
                    <p className="text-slate-600 mt-1">
                        Employee ID: {employee.employeeID} • {employee.department?.departmentName || 'No Department'}
                    </p>
                </div>
                <button
                    onClick={() => navigate(`/employees/${id}/edit`)}
                    className="bg-accent text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                >
                    Edit Profile
                </button>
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
                {activeTab === 'overview' && <EmployeeOverview employee={employee} />}
                {activeTab === 'contracts' && <EmployeeContracts employeeId={employee.employeeID} />}
            </div>
        </div>
    );
};

export default EmployeeProfile;
