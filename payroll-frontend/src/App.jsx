import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import EmployeeProfile from './pages/EmployeeProfile';
import Payrolls from './pages/Payrolls';
import Contracts from './pages/Contracts';
import Periods from './pages/Periods';
import Payments from './pages/Payments';
import Settings from './pages/Settings';
import EmployeeForm from './pages/EmployeeForm';
import ContractForm from './pages/ContractForm';
import DepartmentForm from './pages/DepartmentForm';
import EarningTypeForm from './pages/EarningTypeForm';
import DeductionTypeForm from './pages/DeductionTypeForm';
import PeriodForm from './pages/PeriodForm';
import PayrollForm from './pages/PayrollForm';
import PaymentForm from './pages/PaymentForm';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="employees/new" element={<EmployeeForm />} />
          <Route path="employees/:id" element={<EmployeeProfile />} />
          <Route path="employees/:id/edit" element={<EmployeeForm />} />
          <Route path="contracts" element={<Contracts />} />
          <Route path="contracts/new" element={<ContractForm />} />
          <Route path="contracts/:id/edit" element={<ContractForm />} />
          <Route path="departments/new" element={<DepartmentForm />} />
          <Route path="departments/:id/edit" element={<DepartmentForm />} />
          <Route path="earning-types/new" element={<EarningTypeForm />} />
          <Route path="earning-types/:id/edit" element={<EarningTypeForm />} />
          <Route path="deduction-types/new" element={<DeductionTypeForm />} />
          <Route path="deduction-types/:id/edit" element={<DeductionTypeForm />} />
          <Route path="payrolls" element={<Payrolls />} />
          <Route path="payrolls/new" element={<PayrollForm />} />
          <Route path="payrolls/:id/edit" element={<PayrollForm />} />
          <Route path="periods" element={<Periods />} />
          <Route path="periods/new" element={<PeriodForm />} />
          <Route path="periods/:id/edit" element={<PeriodForm />} />
          <Route path="payments" element={<Payments />} />
          <Route path="payments/new" element={<PaymentForm />} />
          <Route path="payments/:id/edit" element={<PaymentForm />} />
          <Route path="settings" element={<Settings />} />
          
          {/* Redirects for backward compatibility */}
          <Route path="departments" element={<Navigate to="/settings" replace />} />
          <Route path="earning-types" element={<Navigate to="/settings" replace />} />
          <Route path="deduction-types" element={<Navigate to="/settings" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
