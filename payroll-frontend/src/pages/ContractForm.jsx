import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const ContractForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        employee: '', // ID
        jobTitle: '',
        baseSalary: '',
        payBasis: 'Monthly',
        startDate: '',
        endDate: '',
        status: 'Active'
    });
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await api.get('/employees');
                setEmployees(response.data);
            } catch (err) {
                console.error("Failed to load employees", err);
            }
        };
        fetchEmployees();

        if (isEditMode) {
            const fetchContract = async () => {
                setLoading(true);
                try {
                    const response = await api.get(`/contracts/${id}`);
                    const contract = response.data;
                    setFormData({
                        employee: contract.employee ? contract.employee.employeeID : '',
                        jobTitle: contract.jobTitle || '',
                        baseSalary: contract.baseSalary || '',
                        payBasis: contract.payBasis || 'Monthly',
                        startDate: contract.startDate || '',
                        endDate: contract.endDate || '',
                        status: contract.status || 'Active'
                    });
                } catch (err) {
                    console.error("Error fetching contract:", err);
                    setError('Failed to fetch contract details');
                } finally {
                    setLoading(false);
                }
            };
            fetchContract();
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const payload = {
                ...formData,
                employee: formData.employee ? { employeeID: formData.employee } : null,
                baseSalary: parseFloat(formData.baseSalary)
            };
            
            if (isEditMode) {
                await api.put(`/contracts/${id}`, payload);
            } else {
                await api.post('/contracts', payload);
            }
            navigate('/contracts');
        } catch (err) {
            console.error('Error saving contract:', err);
            setError('Failed to save contract.');
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
            <h2 className="text-2xl font-bold mb-6 text-secondary">{isEditMode ? 'Edit Contract' : 'Add New Contract'}</h2>
            
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700">Employee</label>
                    <select 
                        name="employee" 
                        value={formData.employee} 
                        onChange={handleChange} 
                        required
                        disabled={isEditMode} // Usually contracts are tied to an employee, changing it might be weird but allowed. keeping flexible or disabled? Let's leave enabled but maybe specific logic needed. Actually, disabled on edit is safer for consistency.
                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border disabled:bg-slate-100"
                    >
                        <option value="">Select Employee</option>
                        {employees.map(emp => (
                            <option key={emp.employeeID} value={emp.employeeID}>
                                {emp.firstName} {emp.lastName} ({emp.employeeID})
                            </option>
                        ))}
                    </select>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Job Title</label>
                        <input 
                            type="text" 
                            name="jobTitle" 
                            value={formData.jobTitle} 
                            onChange={handleChange} 
                            required 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Status</label>
                        <select 
                            name="status" 
                            value={formData.status} 
                            onChange={handleChange} 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Terminated">Terminated</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Base Salary</label>
                        <input 
                            type="number" 
                            step="0.01"
                            name="baseSalary" 
                            value={formData.baseSalary} 
                            onChange={handleChange} 
                            required 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-slate-700">Pay Basis</label>
                        <select 
                            name="payBasis" 
                            value={formData.payBasis} 
                            onChange={handleChange} 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        >
                            <option value="Monthly">Monthly</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Hourly">Hourly</option>
                            <option value="Annually">Annually</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Start Date</label>
                        <input 
                            type="date" 
                            name="startDate" 
                            value={formData.startDate} 
                            onChange={handleChange} 
                            required 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">End Date</label>
                        <input 
                            type="date" 
                            name="endDate" 
                            value={formData.endDate} 
                            onChange={handleChange} 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                </div>
                
                <div className="flex justify-end gap-3 pt-4">
                    <button 
                        type="button" 
                        onClick={() => navigate('/contracts')}
                        className="px-4 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 transition"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="px-4 py-2 bg-accent text-white rounded hover:bg-blue-600 transition disabled:opacity-50"
                    >
                        {loading ? 'Saving...' : (isEditMode ? 'Update Contract' : 'Create Contract')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ContractForm;
