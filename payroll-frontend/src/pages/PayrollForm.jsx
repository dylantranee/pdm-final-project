import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const PayrollForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        contract: '',
        period: '',
        grossPay: '',
        totalDeductions: '',
        netPay: ''
    });
    const [contracts, setContracts] = useState([]);
    const [periods, setPeriods] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
             try {
                const [contractsRes, periodsRes] = await Promise.all([
                    api.get('/contracts'),
                    api.get('/periods') // Fetch all, ideally filter open ones but for CRUD allowing all
                ]);
                setContracts(contractsRes.data);
                setPeriods(periodsRes.data);
            } catch (err) {
                console.error("Failed to load options", err);
            }
        };
        fetchData();

        if (isEditMode) {
            const fetchPayroll = async () => {
                setLoading(true);
                try {
                    const response = await api.get(`/payrolls/${id}`);
                    const p = response.data;
                    setFormData({
                        contract: p.contract ? p.contract.contractID : '',
                        period: p.period ? p.period.periodID : '',
                        grossPay: p.grossPay || '',
                        totalDeductions: p.totalDeductions || '',
                        netPay: p.netPay || ''
                    });
                } catch (err) {
                    console.error("Error fetching payroll:", err);
                    setError('Failed to fetch details');
                } finally {
                    setLoading(false);
                }
            };
            fetchPayroll();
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
                contract: formData.contract ? { contractID: formData.contract } : null,
                period: formData.period ? { periodID: formData.period } : null,
                grossPay: parseFloat(formData.grossPay),
                totalDeductions: parseFloat(formData.totalDeductions),
                netPay: parseFloat(formData.netPay)
            };

            if (isEditMode) {
                await api.put(`/payrolls/${id}`, payload);
            } else {
                await api.post('/payrolls', payload);
            }
            navigate('/payrolls');
        } catch (err) {
            console.error('Error saving payroll:', err);
            setError('Failed to save payroll.');
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow mt-10">
            <h2 className="text-2xl font-bold mb-6 text-secondary">{isEditMode ? 'Edit Payroll Record' : 'Add New Payroll Record'}</h2>
            
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Contract (Employee)</label>
                        <select 
                            name="contract" 
                            value={formData.contract} 
                            onChange={handleChange} 
                            required 
                            disabled={isEditMode}
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border disabled:bg-slate-100"
                        >
                            <option value="">Select Contract</option>
                            {contracts.map(c => (
                                <option key={c.contractID} value={c.contractID}>
                                    {c.employee ? `${c.employee.firstName} ${c.employee.lastName}` : `Contract ${c.contractID}`} - {c.jobTitle}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Payroll Period</label>
                        <select 
                            name="period" 
                            value={formData.period} 
                            onChange={handleChange} 
                            required 
                            disabled={isEditMode}
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border disabled:bg-slate-100"
                        >
                            <option value="">Select Period</option>
                            {periods.map(p => (
                                <option key={p.periodID} value={p.periodID}>
                                    {p.periodName} ({p.status})
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Gross Pay</label>
                        <input 
                            type="number" 
                            step="0.01"
                            name="grossPay" 
                            value={formData.grossPay} 
                            onChange={handleChange} 
                            required 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Total Deductions</label>
                        <input 
                            type="number" 
                            step="0.01"
                            name="totalDeductions" 
                            value={formData.totalDeductions} 
                            onChange={handleChange} 
                            required 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Net Pay</label>
                        <input 
                            type="number" 
                            step="0.01"
                            name="netPay" 
                            value={formData.netPay} 
                            onChange={handleChange} 
                            required 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <button 
                        type="button" 
                        onClick={() => navigate('/payrolls')}
                        className="px-4 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 transition"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="px-4 py-2 bg-accent text-white rounded hover:bg-blue-600 transition disabled:opacity-50"
                    >
                        {loading ? 'Saving...' : (isEditMode ? 'Update Payroll' : 'Create Payroll')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PayrollForm;
