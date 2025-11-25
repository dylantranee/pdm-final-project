import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const DeductionTypes = () => {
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
    ];

    return <EnhancedDataTable title="Deduction Types" columns={columns} data={types} loading={loading} />;
};

export default DeductionTypes;
