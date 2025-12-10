import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const DeductionTypes = () => {
    const navigate = useNavigate();
    const [types, setTypes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTypes = async () => {
            try {
                const response = await api.get('/deduction-types');
                setTypes(response.data);
            } catch (error) {
                console.error('Error fetching deduction types:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTypes();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this deduction type?')) {
            try {
                await api.delete(`/deduction-types/${id}`);
                setTypes(types.filter((t) => t.deductionTypeID !== id));
            } catch (error) {
                console.error('Error deleting deduction type:', error);
                alert('Failed to delete. It may be in use.');
            }
        }
    };

    const columns = [
        {
            accessorKey: 'deductionTypeID',
            header: 'ID',
            enableSorting: true,
        },
        {
            accessorKey: 'deductionName',
            header: 'Name',
            enableSorting: true,
        },
        {
            accessorKey: 'isPreTax',
            header: 'Pre-Tax',
            cell: ({ row }) => row.original.isPreTax ? 'Yes' : 'No',
            enableSorting: true,
        },
        {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) => (
                <div className="flex gap-2">
                    <button
                        onClick={() => navigate(`/deduction-types/${row.original.deductionTypeID}/edit`)}
                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => handleDelete(row.original.deductionTypeID)}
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
            title="Deduction Types" 
            columns={columns} 
            data={types} 
            loading={loading} 
            onAdd={() => navigate('/deduction-types/new')}
        />
    );
};

export default DeductionTypes;
