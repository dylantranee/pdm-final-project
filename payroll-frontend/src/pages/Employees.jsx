import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const Employees = () => {
    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await api.get('/employees');
                setEmployees(response.data);
            } catch (error) {
                console.error('Error fetching employees:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchEmployees();
    }, []);

    const columns = [
        {
            accessorKey: 'employeeID',
            header: 'ID',
            enableSorting: true,
        },
        {
            id: 'name',
            header: 'Name',
            accessorFn: (row) => `${row.firstName} ${row.middleName || ''} ${row.lastName}`,
            cell: ({ row }) => `${row.original.firstName} ${row.original.middleName || ''} ${row.original.lastName}`,
            enableSorting: true,
        },
        {
            id: 'department',
            header: 'Department',
            accessorFn: (row) => row.department?.departmentName || 'N/A',
            cell: ({ row }) => row.original.department ? row.original.department.departmentName : 'N/A',
            enableSorting: true,
        },
        {
            accessorKey: 'gender',
            header: 'Gender',
            enableSorting: true,
        },
        {
            accessorKey: 'dateOfBirth',
            header: 'DOB',
            enableSorting: true,
        },
        {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) => (
                <button
                    onClick={() => navigate(`/employees/${row.original.employeeID}`)}
                    className="bg-accent text-white px-3 py-1 rounded text-xs hover:bg-blue-600 transition"
                >
                    View Profile
                </button>
            ),
            enableSorting: false,
        },
    ];

    return <EnhancedDataTable title="Employees" columns={columns} data={employees} loading={loading} onAdd={() => {}} />;
};

export default Employees;
