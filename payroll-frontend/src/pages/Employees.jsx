import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';

const Employees = () => {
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
        { header: 'ID', accessor: 'employeeID' },
        { header: 'Name', render: (row) => `${row.firstName} ${row.middleName || ''} ${row.lastName}` },
        { header: 'Department', render: (row) => row.department ? row.department.departmentName : 'N/A' },
        { header: 'Gender', accessor: 'gender' },
        { header: 'DOB', accessor: 'dateOfBirth' },
    ];

    return <DataTable title="Employees" columns={columns} data={employees} loading={loading} onAdd={() => {}} />;
};

export default Employees;
