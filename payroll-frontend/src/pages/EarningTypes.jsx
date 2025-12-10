import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const EarningTypes = () => {
    const navigate = useNavigate();
    const [types, setTypes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTypes = async () => {
            try {
                const response = await api.get('/earning-types');
                setTypes(response.data);
            } catch (error) {
                console.error('Error fetching earning types:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTypes();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this earning type?')) {
            try {
                await api.delete(`/earning-types/${id}`);
                setTypes(types.filter((t) => t.earningTypeID !== id));
            } catch (error) {
                console.error('Error deleting earning type:', error);
                alert('Failed to delete. It may be in use.');
            }
        }
    };

    const columns = [
        { accessorKey: 'earningTypeID', header: 'ID', enableSorting: true },
        { accessorKey: 'earningName', header: 'Name', enableSorting: true },
        { 
            accessorKey: 'isTaxable', 
            header: 'Taxable', 
            cell: ({ row }) => row.original.isTaxable ? 'Yes' : 'No',
            enableSorting: true 
        },
        { 
            accessorKey: 'isRecurring', 
            header: 'Recurring', 
            cell: ({ row }) => row.original.isRecurring ? 'Yes' : 'No',
            enableSorting: true 
        },
        {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) => (
                <div className="flex gap-2">
                    <button
                        onClick={() => navigate(`/earning-types/${row.original.earningTypeID}/edit`)}
                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => handleDelete(row.original.earningTypeID)}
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
            title="Earning Types" 
            columns={columns} 
            data={types} 
            loading={loading}
            onAdd={() => navigate('/earning-types/new')}
        />
    );
};

export default EarningTypes;
