import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const Departments = () => {
    const navigate = useNavigate();
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const response = await api.get('/departments');
                setDepartments(response.data);
            } catch (error) {
                console.error('Error fetching departments:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDepartments();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this department?')) {
            try {
                await api.delete(`/departments/${id}`);
                setDepartments(departments.filter((d) => d.departmentID !== id));
            } catch (error) {
                console.error('Error deleting department:', error);
                alert('Failed to delete department. It may be in use.');
            }
        }
    };

    const columns = [
        {
            accessorKey: 'departmentID',
            header: 'ID',
            enableSorting: true,
        },
        {
            accessorKey: 'departmentName',
            header: 'Name',
            enableSorting: true,
        },
        {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) => (
                <div className="flex gap-2">
                    <button
                        onClick={() => navigate(`/departments/${row.original.departmentID}/edit`)}
                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => handleDelete(row.original.departmentID)}
                        className="text-red-600 hover:text-red-900 text-sm font-medium"
                    >
                        Delete
                    </button>
                </div>
            ),
            enableSorting: false,
        },
    ];

    return (
        <EnhancedDataTable 
            title="Departments" 
            columns={columns} 
            data={departments} 
            loading={loading} 
            onAdd={() => navigate('/departments/new')}
        />
    );
};

export default Departments;
