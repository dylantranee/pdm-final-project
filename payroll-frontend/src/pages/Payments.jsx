import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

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
        {
            accessorKey: 'paymentID',
            header: 'ID',
            enableSorting: true,
        },
        {
            id: 'payrollID',
            header: 'Payroll ID',
            accessorFn: (row) => row.payroll?.payrollID,
            cell: ({ row }) => row.original.payroll?.payrollID,
            enableSorting: true,
        },
        {
            accessorKey: 'paymentDate',
            header: 'Payment Date',
            enableSorting: true,
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => (
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    row.original.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                    {row.original.status}
                </span>
            ),
            enableSorting: true,
        },
    ];

    return <EnhancedDataTable title="Payments" columns={columns} data={payments} loading={loading} />;
};

export default Payments;
