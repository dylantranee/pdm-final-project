import React from 'react';

const EmployeeOverview = ({ employee }) => {
    const infoSections = [
        {
            title: 'Personal Information',
            fields: [
                { label: 'Full Name', value: `${employee.firstName} ${employee.middleName || ''} ${employee.lastName}` },
                { label: 'Gender', value: employee.gender || 'N/A' },
                { label: 'Date of Birth', value: employee.dateOfBirth || 'N/A' },
                { label: 'National ID', value: employee.nationalID || 'N/A' },
            ]
        },
        {
            title: 'Contact Information',
            fields: [
                { label: 'Email', value: employee.email || 'N/A' },
                { label: 'Phone', value: employee.phoneNumber || 'N/A' },
                { label: 'Address', value: employee.address || 'N/A' },
            ]
        },
        {
            title: 'Employment Information',
            fields: [
                { label: 'Employee ID', value: employee.employeeID },
                { label: 'Department', value: employee.department?.departmentName || 'N/A' },
                { label: 'Hire Date', value: employee.hireDate || 'N/A' },
            ]
        },
    ];

    return (
        <div className="space-y-6">
            {infoSections.map((section, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-700 mb-4">{section.title}</h3>
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {section.fields.map((field, fieldIndex) => (
                            <div key={fieldIndex}>
                                <dt className="text-sm font-medium text-slate-500">{field.label}</dt>
                                <dd className="mt-1 text-sm text-slate-900">{field.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            ))}
        </div>
    );
};

export default EmployeeOverview;
