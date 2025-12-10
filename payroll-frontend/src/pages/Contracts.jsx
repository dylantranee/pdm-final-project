import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import DataTable from '../components/DataTable';

const Contracts = () => {
    const navigate = useNavigate();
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

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this contract?')) {
            try {
                await api.delete(`/contracts/${id}`);
                setContracts(contracts.filter((c) => c.contractID !== id));
            } catch (error) {
                console.error('Error deleting contract:', error);
                alert('Failed to delete contract.');
            }
        }
    };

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
        )},
        { header: 'Actions', render: (row) => (
            <div className="flex gap-2">
                <button
                    onClick={() => navigate(`/contracts/${row.contractID}/edit`)}
                    className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                >
                    Edit
                </button>
                <button
                    onClick={() => handleDelete(row.contractID)}
                    className="text-red-600 hover:text-red-900 text-sm font-medium"
                >
                    Delete
                </button>
            </div>
        )}
    ];

    return (
        <DataTable 
            title="Employment Contracts" 
            columns={columns} 
            data={contracts} 
            loading={loading} 
            onAdd={() => navigate('/contracts/new')}
        />
    );
};

export default Contracts;
