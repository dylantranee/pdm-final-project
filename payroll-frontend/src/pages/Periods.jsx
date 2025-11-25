import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';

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
        { header: 'ID', accessor: 'periodID' },
        { header: 'Name', accessor: 'periodName' },
        { header: 'Start Date', accessor: 'startDate' },
        { header: 'End Date', accessor: 'endDate' },
        { header: 'Status', render: (row) => (
            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                row.status === 'Open' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
            }`}>
                {row.status}
            </span>
        )}
    ];

    return <DataTable title="Payroll Periods" columns={columns} data={periods} loading={loading} />;
};

export default Periods;
