import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import EnhancedDataTable from '../components/EnhancedDataTable';

const Employees = () => {
    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    const [departments, setDepartments] = useState([]);
    const [selectedDepartment, setSelectedDepartment] = useState('All');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [empResponse, deptResponse] = await Promise.all([
                    api.get('/employees'),
                    api.get('/departments')
                ]);
                setEmployees(empResponse.data);
                setDepartments(deptResponse.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredEmployees = selectedDepartment === 'All' 
        ? employees 
        : employees.filter(emp => emp.department?.departmentID === selectedDepartment);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await api.delete(`/employees/${id}`);
                setEmployees(employees.filter((emp) => emp.employeeID !== id));
            } catch (error) {
                console.error('Error deleting employee:', error);
                alert('Failed to delete employee. They may depend on other data.');
            }
        }
    };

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
                <div className="flex gap-2">
                    <button
                        onClick={() => navigate(`/employees/${row.original.employeeID}`)}
                        className="bg-accent text-white px-3 py-1 rounded text-xs hover:bg-blue-600 transition"
                    >
                        View Profile
                    </button>
                    <button
                        onClick={() => handleDelete(row.original.employeeID)}
                        className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600 transition"
                    >
                        Delete
                    </button>
                </div>
            ),
            enableSorting: false,
        },
    ];

    return (
        <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <label htmlFor="department-filter" className="font-medium text-slate-700">Filter by Department:</label>
                    <select
                        id="department-filter"
                        value={selectedDepartment}
                        onChange={(e) => setSelectedDepartment(e.target.value)}
                        className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                        <option value="All">All Departments</option>
                        {departments.map((dept) => (
                            <option key={dept.departmentID} value={dept.departmentID}>
                                {dept.departmentName}
                            </option>
                        ))}
                    </select> 
                 </div>
            </div>

            <EnhancedDataTable
                title="Employees"
                columns={columns}
                data={filteredEmployees}
                loading={loading}
                onAdd={() => navigate('/employees/new')}
                initialSorting={[{ id: 'department', desc: false }]}
            />
        </div>
    );
};

export default Employees;
