import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const Payments = () => {
    const navigate = useNavigate();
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

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this payment record?')) {
            try {
                await api.delete(`/payments/${id}`);
                setPayments(payments.filter((p) => p.paymentID !== id));
            } catch (error) {
                console.error('Error deleting payment:', error);
                alert('Failed to delete payment.');
            }
        }
    };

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
        {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) => (
                <div className="flex gap-2">
                    <button
                        onClick={() => navigate(`/payments/${row.original.paymentID}/edit`)}
                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => handleDelete(row.original.paymentID)}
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
            title="Payments" 
            columns={columns} 
            data={payments} 
            loading={loading} 
            onAdd={() => navigate('/payments/new')}
        />
    );
};

export default Payments;
