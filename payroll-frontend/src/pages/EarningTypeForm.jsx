import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const EarningTypeForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        earningName: '',
        isTaxable: false,
        isRecurring: false
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isEditMode) {
            const fetchEarningType = async () => {
                setLoading(true);
                try {
                    const response = await api.get(`/earning-types/${id}`);
                    setFormData(response.data);
                } catch (err) {
                    console.error("Error fetching earning type:", err);
                    setError('Failed to fetch details');
                } finally {
                    setLoading(false);
                }
            };
            fetchEarningType();
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isEditMode) {
                await api.put(`/earning-types/${id}`, formData);
            } else {
                await api.post('/earning-types', formData);
            }
            navigate('/settings');
        } catch (err) {
            console.error('Error saving earning type:', err);
            setError('Failed to save earning type.');
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded shadow mt-10">
            <h2 className="text-2xl font-bold mb-6 text-secondary">{isEditMode ? 'Edit Earning Type' : 'Add New Earning Type'}</h2>
            
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700">Name</label>
                    <input 
                        type="text" 
                        name="earningName" 
                        value={formData.earningName} 
                        onChange={handleChange} 
                        required 
                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                    />
                </div>
                
                <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                            type="checkbox" 
                            name="isTaxable" 
                            checked={formData.isTaxable} 
                            onChange={handleChange} 
                            className="rounded border-slate-300 text-accent focus:ring-accent"
                        />
                        <span className="text-sm font-medium text-slate-700">Taxable</span>
                    </label>
                    
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                            type="checkbox" 
                            name="isRecurring" 
                            checked={formData.isRecurring} 
                            onChange={handleChange} 
                            className="rounded border-slate-300 text-accent focus:ring-accent"
                        />
                        <span className="text-sm font-medium text-slate-700">Recurring</span>
                    </label>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <button 
                        type="button" 
                        onClick={() => navigate('/settings')}
                        className="px-4 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 transition"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="px-4 py-2 bg-accent text-white rounded hover:bg-blue-600 transition disabled:opacity-50"
                    >
                        {loading ? 'Saving...' : (isEditMode ? 'Update Earning Type' : 'Create Earning Type')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EarningTypeForm;
