import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const EmployeeForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        employeeID: '',
        firstName: '',
        middleName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        gender: '',
        dateOfBirth: '',
        address: '',
        department: null // Expecting full object or ID based on backend. Usually we send ID or object with ID.
    });
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const response = await api.get('/departments');
                setDepartments(response.data);
            } catch (err) {
                console.error("Failed to load departments", err);
            }
        };
        fetchDepartments();

        if (isEditMode) {
            const fetchEmployee = async () => {
                setLoading(true);
                try {
                    const response = await api.get(`/employees/${id}`);
                    const emp = response.data;
                    setFormData({
                        employeeID: emp.employeeID || '',
                        firstName: emp.firstName || '',
                        middleName: emp.middleName || '',
                        lastName: emp.lastName || '',
                        email: emp.email || '',
                        phoneNumber: emp.phoneNumber || '',
                        gender: emp.gender || '',
                        dateOfBirth: emp.dateOfBirth || '',
                        address: emp.address || '',
                        department: emp.department ? emp.department.departmentID : '' // Store ID for select
                    });
                } catch (err) {
                    console.error("Error fetching employee for edit:", err);
                    setError('Failed to fetch employee details');
                } finally {
                    setLoading(false);
                }
            };
            fetchEmployee();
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
            // Prepare payload
            // If department is selected, we need to send it as an object if backend expects object, 
            // or just the ID if backend handles it. Looking at existing code, usually object is safer for JPA relations if mapped that way,
            // but let's try constructing the object with ID.
            const payload = {
                ...formData,
                department: formData.department ? { departmentID: formData.department } : null
            };
            
            // Clean up empty strings to nulls if backend prefers? Or keep as strings.
            
            if (isEditMode) {
                await api.put(`/employees/${id}`, payload);
            } else {
                await api.post('/employees', payload);
            }
            navigate('/employees');
        } catch (err) {
            console.error('Error saving employee:', err);
            setError('Failed to save employee. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
            <h2 className="text-2xl font-bold mb-6 text-secondary">{isEditMode ? 'Edit Employee' : 'Add New Employee'}</h2>
            
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-slate-700">Employee ID</label>
                        <input 
                            type="text" 
                            name="employeeID" 
                            value={formData.employeeID} 
                            onChange={handleChange} 
                            disabled={isEditMode}
                            required={!isEditMode}
                            placeholder="e.g. EMP001"
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border disabled:bg-slate-100"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">First Name</label>
                        <input 
                            type="text" 
                            name="firstName" 
                            value={formData.firstName} 
                            onChange={handleChange} 
                            required 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Middle Name</label>
                        <input 
                            type="text" 
                            name="middleName" 
                            value={formData.middleName} 
                            onChange={handleChange} 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Last Name</label>
                        <input 
                            type="text" 
                            name="lastName" 
                            value={formData.lastName} 
                            onChange={handleChange} 
                            required 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Date of Birth</label>
                        <input 
                            type="date" 
                            name="dateOfBirth" 
                            value={formData.dateOfBirth} 
                            onChange={handleChange} 
                            required 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-slate-700">Gender</label>
                        <select 
                            name="gender" 
                            value={formData.gender} 
                            onChange={handleChange} 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Department</label>
                        <select 
                            name="department" 
                            value={formData.department || ''} 
                            onChange={handleChange} 
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                        >
                            <option value="">Select Department</option>
                            {departments.map(dept => (
                                <option key={dept.departmentID} value={dept.departmentID}>
                                    {dept.departmentName}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                
                 <div>
                    <label className="block text-sm font-medium text-slate-700">Email</label>
                    <input 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50 p-2 border"
                    />
                </div>
                
                <div className="flex justify-end gap-3 pt-4">
                    <button 
                        type="button" 
                        onClick={() => navigate('/employees')}
                        className="px-4 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 transition"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="px-4 py-2 bg-accent text-white rounded hover:bg-blue-600 transition disabled:opacity-50"
                    >
                        {loading ? 'Saving...' : (isEditMode ? 'Update Employee' : 'Create Employee')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EmployeeForm;
