import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Departments from './pages/Departments';
import Payrolls from './pages/Payrolls';
import Contracts from './pages/Contracts';
import Periods from './pages/Periods';
import Payments from './pages/Payments';
import EarningTypes from './pages/EarningTypes';
import DeductionTypes from './pages/DeductionTypes';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="departments" element={<Departments />} />
          <Route path="contracts" element={<Contracts />} />
          <Route path="payrolls" element={<Payrolls />} />
          <Route path="periods" element={<Periods />} />
          <Route path="payments" element={<Payments />} />
          <Route path="earning-types" element={<EarningTypes />} />
          <Route path="deduction-types" element={<DeductionTypes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
