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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="employees/:id" element={<EmployeeProfile />} />
          <Route path="contracts" element={<Contracts />} />
          <Route path="payrolls" element={<Payrolls />} />
          <Route path="periods" element={<Periods />} />
          <Route path="payments" element={<Payments />} />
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
