import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const Periods = () => {
    const navigate = useNavigate();
    const [periods, setPeriods] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPeriods = async () => {
            try {
                const response = await api.get('/periods');
                setPeriods(response.data);
            } catch (error) {
                console.error('Error fetching periods:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPeriods();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this period?')) {
            try {
                await api.delete(`/periods/${id}`);
                setPeriods(periods.filter((p) => p.periodID !== id));
            } catch (error) {
                console.error('Error deleting period:', error);
                alert('Failed to delete period.');
            }
        }
    };

    const columns = [
        {
            accessorKey: 'periodID',
            header: 'ID',
            enableSorting: true,
        },
        {
            accessorKey: 'periodName',
            header: 'Name',
            enableSorting: true,
        },
        {
            accessorKey: 'startDate',
            header: 'Start Date',
            enableSorting: true,
        },
        {
            accessorKey: 'endDate',
            header: 'End Date',
            enableSorting: true,
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => (
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    row.original.status === 'Open' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                    {row.original.status}
                </span>
            ),
            enableSorting: true,
        },
        {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) => (
                <div className="flex gap-2">
                    <button
                        onClick={() => navigate(`/periods/${row.original.periodID}/edit`)}
                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => handleDelete(row.original.periodID)}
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
            title="Payroll Periods" 
            columns={columns} 
            data={periods} 
            loading={loading} 
            onAdd={() => navigate('/periods/new')}
        />
    );
};

export default Periods;
