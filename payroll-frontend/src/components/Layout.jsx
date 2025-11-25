import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const Layout = () => {
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Dashboard' },
        { path: '/employees', label: 'Employees' },
        { path: '/contracts', label: 'Contracts' },
        { path: '/payrolls', label: 'Payrolls' },
        { path: '/periods', label: 'Periods' },
        { path: '/payments', label: 'Payments' },
        { path: '/settings', label: 'Settings', icon: '⚙️' },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <header className="bg-primary text-white shadow-md">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold tracking-tight">Payroll Manager</h1>
                    <nav className="flex space-x-4 overflow-x-auto pb-2 md:pb-0">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`text-sm font-medium transition-colors hover:text-accent whitespace-nowrap ${
                                    location.pathname === item.path || location.pathname.startsWith(item.path + '/') 
                                        ? 'text-accent' 
                                        : 'text-slate-300'
                                }`}
                            >
                                {item.icon && <span className="mr-1">{item.icon}</span>}
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </header>
            <main className="flex-grow container mx-auto px-6 py-8">
                <Outlet />
            </main>
            <footer className="bg-white border-t border-slate-200 mt-auto">
                <div className="container mx-auto px-6 py-6 text-center text-slate-500 text-sm">
                    &copy; 2025 Payroll Management System
                </div>
            </footer>
        </div>
    );
};

export default Layout;
