import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const Payrolls = () => {
    const [payrolls, setPayrolls] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPayrolls = async () => {
            try {
                const response = await api.get('/payrolls');
                setPayrolls(response.data);
            } catch (err) {
                console.error('Error fetching payrolls:', err);
                setError(err.message || 'Unknown error');
            } finally {
                setLoading(false);
            }
        };
        fetchPayrolls();
    }, []);

    const handleProcess = async (id) => {
        try {
            await api.post(`/payrolls/${id}/process`);
            // Refresh data
            const response = await api.get('/payrolls');
            setPayrolls(response.data);
        } catch (error) {
            console.error('Error processing payroll:', error);
        }
    };

    const columns = [
        {
            accessorKey: 'payrollID',
            header: 'ID',
            enableSorting: true,
        },
        {
            id: 'employee',
            header: 'Employee',
            accessorFn: (row) => `${row.contract?.employee?.firstName} ${row.contract?.employee?.lastName}`,
            cell: ({ row }) => `${row.original.contract?.employee?.firstName} ${row.original.contract?.employee?.lastName}`,
            enableSorting: true,
        },
        {
            id: 'period',
            header: 'Period',
            accessorFn: (row) => row.period?.periodName,
            cell: ({ row }) => row.original.period?.periodName,
            enableSorting: true,
        },
        {
            id: 'jobTitle',
            header: 'Job Title',
            accessorFn: (row) => row.contract?.jobTitle,
            cell: ({ row }) => row.original.contract?.jobTitle,
            enableSorting: true,
        },
        {
            accessorKey: 'grossPay',
            header: 'Gross Pay',
            cell: ({ row }) => row.original.grossPay ? `$${row.original.grossPay}` : '-',
            enableSorting: true,
        },
        {
            accessorKey: 'totalDeductions',
            header: 'Deductions',
            cell: ({ row }) => row.original.totalDeductions ? `$${row.original.totalDeductions}` : '-',
            enableSorting: true,
        },
        {
            accessorKey: 'netPay',
            header: 'Net Pay',
            cell: ({ row }) => row.original.netPay ? `$${row.original.netPay}` : '-',
            enableSorting: true,
        },
        {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) => (
                <button
                    onClick={() => handleProcess(row.original.payrollID)}
                    className="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 transition"
                >
                    Process
                </button>
            ),
            enableSorting: false,
        },
    ];

    if (error) return <div className="text-red-500 text-center py-10">Error: {error}</div>;

    return <EnhancedDataTable title="Payrolls" columns={columns} data={payrolls} loading={loading} onAdd={() => {}} />;
};

export default Payrolls;
