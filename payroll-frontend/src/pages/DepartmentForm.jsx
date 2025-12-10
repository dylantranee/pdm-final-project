import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const DepartmentForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        departmentID: '',
        departmentName: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isEditMode) {
            const fetchDepartment = async () => {
                setLoading(true);
                try {
                    const response = await api.get(`/departments/${id}`);
                    setFormData(response.data);
                } catch (err) {
                    console.error("Error fetching department:", err);
                    setError('Failed to fetch department details');
                } finally {
                    setLoading(false);
                }
            };
            fetchDepartment();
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
                await api.put(`/departments/${id}`, formData);
            } else {
                await api.post('/departments', formData);
            }
            navigate('/settings'); // Return to settings page
        } catch (err) {
            console.error('Error saving department:', err);
            setError('Failed to save department.');
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded shadow mt-10">
            <h2 className="text-2xl font-bold mb-6 text-secondary">{isEditMode ? 'Edit Department' : 'Add New Department'}</h2>
            
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700">Department ID</label>
                    <input 
                        type="text" 
                        name="departmentID" 
                        value={formData.departmentID} 
                        onChange={handleChange} 
                        required 
                        disabled={isEditMode}
                        placeholder="e.g. HR, IT, FINANCE"
                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border disabled:bg-slate-100"
                    />
                    <p className="text-xs text-slate-500 mt-1">Unique identifier for the department.</p>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700">Department Name</label>
                    <input 
                        type="text" 
                        name="departmentName" 
                        value={formData.departmentName} 
                        onChange={handleChange} 
                        required 
                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                    />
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
                        {loading ? 'Saving...' : (isEditMode ? 'Update Department' : 'Create Department')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default DepartmentForm;
