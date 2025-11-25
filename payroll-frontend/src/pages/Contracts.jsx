import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';

const Contracts = () => {
    const [contracts, setContracts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContracts = async () => {
            try {
                const response = await api.get('/contracts');
                setContracts(response.data);
            } catch (error) {
                console.error('Error fetching contracts:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchContracts();
    }, []);

    const columns = [
        { header: 'ID', accessor: 'contractID' },
        { header: 'Employee', render: (row) => `${row.employee?.firstName} ${row.employee?.lastName}` },
        { header: 'Job Title', accessor: 'jobTitle' },
        { header: 'Base Salary', render: (row) => `$${row.baseSalary}` },
        { header: 'Pay Basis', accessor: 'payBasis' },
        { header: 'Start Date', accessor: 'startDate' },
        { header: 'Status', render: (row) => (
            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                row.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
                {row.status}
            </span>
        )}
    ];

    return <DataTable title="Employment Contracts" columns={columns} data={contracts} loading={loading} />;
};

export default Contracts;
