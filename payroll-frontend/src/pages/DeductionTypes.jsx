import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';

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
        { header: 'ID', accessor: 'deductionTypeID' },
        { header: 'Name', accessor: 'deductionName' },
        { header: 'Pre-Tax', render: (row) => row.isPreTax ? 'Yes' : 'No' },
    ];

    return <DataTable title="Deduction Types" columns={columns} data={types} loading={loading} />;
};

export default DeductionTypes;
