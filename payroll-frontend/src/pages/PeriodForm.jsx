import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const PeriodForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        periodName: '',
        startDate: '',
        endDate: '',
        status: 'Open'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isEditMode) {
            const fetchPeriod = async () => {
                setLoading(true);
                try {
                    const response = await api.get(`/periods/${id}`);
                    setFormData(response.data);
                } catch (err) {
                    console.error("Error fetching period:", err);
                    setError('Failed to fetch details');
                } finally {
                    setLoading(false);
                }
            };
            fetchPeriod();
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
            if (isEditMode) {
                await api.put(`/periods/${id}`, formData);
            } else {
                await api.post('/periods', formData);
            }
            navigate('/periods');
        } catch (err) {
            console.error('Error saving period:', err);
            setError('Failed to save period.');
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded shadow mt-10">
            <h2 className="text-2xl font-bold mb-6 text-secondary">{isEditMode ? 'Edit Payroll Period' : 'Add New Payroll Period'}</h2>
            
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700">Period Name</label>
                    <input 
                        type="text" 
                        name="periodName" 
                        value={formData.periodName} 
                        onChange={handleChange} 
                        required 
                        placeholder="e.g. January 2024"
                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                    />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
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
                            required 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700">Status</label>
                    <select 
                        name="status" 
                        value={formData.status} 
                        onChange={handleChange} 
                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                    >
                        <option value="Open">Open</option>
                        <option value="Closed">Closed</option>
                        <option value="Processing">Processing</option>
                    </select>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <button 
                        type="button" 
                        onClick={() => navigate('/periods')}
                        className="px-4 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 transition"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="px-4 py-2 bg-accent text-white rounded hover:bg-blue-600 transition disabled:opacity-50"
                    >
                        {loading ? 'Saving...' : (isEditMode ? 'Update Period' : 'Create Period')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PeriodForm;
