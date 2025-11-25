import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import EnhancedDataTable from './EnhancedDataTable';

const EmployeeContracts = ({ employeeId }) => {
    const [contracts, setContracts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContracts = async () => {
            try {
                // Fetch all contracts and filter by employee
                const response = await api.get('/contracts');
                const employeeContracts = response.data.filter(
                    contract => contract.employee?.employeeID === employeeId
                );
                setContracts(employeeContracts);
            } catch (error) {
                console.error('Error fetching contracts:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchContracts();
    }, [employeeId]);

    const columns = [
        {
            accessorKey: 'contractID',
            header: 'Contract ID',
            enableSorting: true,
        },
        {
            accessorKey: 'jobTitle',
            header: 'Job Title',
            enableSorting: true,
        },
        {
            accessorKey: 'baseSalary',
            header: 'Base Salary',
            cell: ({ row }) => `$${row.original.baseSalary}`,
            enableSorting: true,
        },
        {
            accessorKey: 'payBasis',
            header: 'Pay Basis',
            enableSorting: true,
        },
        {
            accessorKey: 'startDate',
            header: 'Start Date',
            enableSorting: true,
        },
        {
            accessorKey: 'endDate',
            header: 'End Date',
            cell: ({ row }) => row.original.endDate || 'Current',
            enableSorting: true,
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => (
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    row.original.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                    {row.original.status}
                </span>
            ),
            enableSorting: true,
        },
    ];

    return (
        <div>
            {contracts.length === 0 && !loading ? (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
                    <p className="text-slate-500">No contracts found for this employee</p>
                </div>
            ) : (
                <EnhancedDataTable
                    title="Employment Contracts"
                    columns={columns}
                    data={contracts}
                    loading={loading}
                />
            )}
        </div>
    );
};

export default EmployeeContracts;
