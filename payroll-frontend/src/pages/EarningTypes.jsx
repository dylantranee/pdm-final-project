import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';

const EarningTypes = () => {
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

    const columns = [
        { header: 'ID', accessor: 'earningTypeID' },
        { header: 'Name', accessor: 'earningName' },
        { header: 'Taxable', render: (row) => row.isTaxable ? 'Yes' : 'No' },
        { header: 'Recurring', render: (row) => row.isRecurring ? 'Yes' : 'No' },
    ];

    return <DataTable title="Earning Types" columns={columns} data={types} loading={loading} />;
};

export default EarningTypes;
