import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const Periods = () => {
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
    ];

    return <EnhancedDataTable title="Payroll Periods" columns={columns} data={periods} loading={loading} />;
};

export default Periods;
