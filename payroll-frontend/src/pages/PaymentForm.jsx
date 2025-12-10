import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const PaymentForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        payroll: '',
        paymentDate: '',
        status: 'Pending'
    });
    const [payrolls, setPayrolls] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOptions = async () => {
             try {
                const payrollsRes = await api.get('/payrolls');
                setPayrolls(payrollsRes.data);
            } catch (err) {
                console.error("Failed to load options", err);
            }
        };
        fetchOptions();

        if (isEditMode) {
            const fetchPayment = async () => {
                setLoading(true);
                try {
                    const response = await api.get(`/payments/${id}`);
                    const p = response.data;
                    setFormData({
                        payroll: p.payroll ? p.payroll.payrollID : '',
                        paymentDate: p.paymentDate || '',
                        status: p.status || 'Pending'
                    });
                } catch (err) {
                    console.error("Error fetching payment:", err);
                    setError('Failed to fetch details');
                } finally {
                    setLoading(false);
                }
            };
            fetchPayment();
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
                payroll: formData.payroll ? { payrollID: formData.payroll } : null
            };

            if (isEditMode) {
                await api.put(`/payments/${id}`, payload);
            } else {
                await api.post('/payments', payload);
            }
            navigate('/payments');
        } catch (err) {
            console.error('Error saving payment:', err);
            setError('Failed to save payment.');
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded shadow mt-10">
            <h2 className="text-2xl font-bold mb-6 text-secondary">{isEditMode ? 'Edit Payment' : 'Add New Payment'}</h2>
            
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700">Payroll Record</label>
                    <select 
                        name="payroll" 
                        value={formData.payroll} 
                        onChange={handleChange} 
                        required 
                        disabled={isEditMode}
                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border disabled:bg-slate-100"
                    >
                        <option value="">Select Payroll</option>
                        {payrolls.map(p => (
                            <option key={p.payrollID} value={p.payrollID}>
                                ID: {p.payrollID} - {p.contract?.employee?.lastName} ({p.period?.periodName}) - ${p.netPay}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-slate-700">Payment Date</label>
                        <input 
                            type="date" 
                            name="paymentDate" 
                            value={formData.paymentDate} 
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
                            <option value="Pending">Pending</option>
                            <option value="Paid">Paid</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <button 
                        type="button" 
                        onClick={() => navigate('/payments')}
                        className="px-4 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 transition"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="px-4 py-2 bg-accent text-white rounded hover:bg-blue-600 transition disabled:opacity-50"
                    >
                        {loading ? 'Saving...' : (isEditMode ? 'Update Payment' : 'Create Payment')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PaymentForm;
