import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';

const Payrolls = () => {
    const [payrolls, setPayrolls] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPayrolls = async () => {
            try {
                const response = await api.get('/payrolls');
                setPayrolls(response.data);
            } catch (error) {
                console.error('Error fetching payrolls:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPayrolls();
    }, []);

    const columns = [
        { header: 'ID', accessor: 'payrollID' },
        { header: 'Employee', render: (row) => `${row.contract?.employee?.firstName} ${row.contract?.employee?.lastName}` },
        { header: 'Period', render: (row) => row.period?.periodName },
        { header: 'Job Title', render: (row) => row.contract?.jobTitle },
    ];

    return <DataTable title="Payrolls" columns={columns} data={payrolls} loading={loading} onAdd={() => {}} />;
};

export default Payrolls;
