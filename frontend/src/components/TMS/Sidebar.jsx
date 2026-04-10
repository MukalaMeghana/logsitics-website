import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Home,
    Calendar,
    Package,
    Map,
    Truck,
    Users,
    Warehouse,
    FileText,
    Building2,
    LogOut,
    Receipt,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
    { name: 'Dashboard', icon: Home, path: '/' },
    { name: 'Planning', icon: Calendar, path: '/planning' },
    { name: 'Shipments', icon: Package, path: '/shipments' },
    { name: 'Tracking', icon: Map, path: '/tracking' },
    { name: 'Carriers', icon: Truck, path: '/carriers' },
    { name: 'Customers', icon: Users, path: '/customers' },
    { name: 'Facilities', icon: Warehouse, path: '/facilities' },
    { name: 'Billing', icon: Receipt, path: '/billing' },
    { name: 'Organization', icon: Building2, path: '/organization' },
];

const Sidebar = () => {
    const location = useLocation();
    const { user, logout } = useAuth();

    return (
        <div className="w-64 h-screen bg-slate-900 border-r border-slate-800 flex flex-col sticky left-0 top-0 z-50">
            {/* Logo */}
            <div className="px-5 py-3 border-b border-slate-800/60">
                <h2 className="text-base font-bold text-white flex items-center gap-2.5">
                    <div className="p-1.5 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/30">
                        <Truck className="text-white w-4 h-4" />
                    </div>
                    SmartLog
                </h2>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-3 space-y-0.5">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path ||
                        (item.path !== '/' && location.pathname.startsWith(item.path));
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group ${isActive
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                                : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                                }`}
                        >
                            <item.icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-white'}`} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* User Footer */}
            <div className="px-3 py-3 border-t border-slate-800/60 bg-slate-900/50">
                <div className="bg-slate-800/40 rounded-xl p-3 mb-2 border border-slate-700/30">
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.2em] mb-1.5">Signed In As</p>
                    <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {user?.username?.[0]?.toUpperCase() || 'A'}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-xs font-bold text-white truncate">{user?.username || 'Admin'}</p>
                            <p className="text-[9px] text-slate-500 truncate uppercase tracking-wider">{user?.role?.replace('_', ' ') || 'ADMIN'}</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="flex items-center gap-2.5 w-full px-3 py-2 text-slate-400 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-all duration-300 group"
                >
                    <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-xs font-medium">Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
