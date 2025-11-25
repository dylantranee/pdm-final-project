import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';

const Payments = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPayments = async () => {
            try {
                const response = await api.get('/payments');
                setPayments(response.data);
            } catch (error) {
                console.error('Error fetching payments:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPayments();
    }, []);

    const columns = [
        { header: 'ID', accessor: 'paymentID' },
        { header: 'Payroll ID', render: (row) => row.payroll?.payrollID },
        { header: 'Payment Date', accessor: 'paymentDate' },
        { header: 'Status', render: (row) => (
            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                row.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
            }`}>
                {row.status}
            </span>
        )}
    ];

    return <DataTable title="Payments" columns={columns} data={payments} loading={loading} />;
};

export default Payments;
