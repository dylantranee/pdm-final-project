import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const Departments = () => {
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const response = await api.get('/departments');
                setDepartments(response.data);
            } catch (error) {
                console.error('Error fetching departments:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDepartments();
    }, []);

    const columns = [
        {
            accessorKey: 'departmentID',
            header: 'ID',
            enableSorting: true,
        },
        {
            accessorKey: 'departmentName',
            header: 'Name',
            enableSorting: true,
        },
    ];

    return <EnhancedDataTable title="Departments" columns={columns} data={departments} loading={loading} onAdd={() => {}} />;
};

export default Departments;
