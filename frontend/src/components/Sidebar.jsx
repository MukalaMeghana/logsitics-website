import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, Warehouse, Truck, Users, Settings, LogOut, Home, Building2, Map, FileText, Calendar, Receipt } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { user, logout } = useAuth();

    const menuItems = {
        ADMIN: [
            { name: 'Dashboard', icon: <Home size={20} />, path: '/' },
            { name: 'Planning', icon: <Calendar size={20} />, path: '/planning' },
            { name: 'Shipments', icon: <Package size={20} />, path: '/shipments' },
            { name: 'Tracking', icon: <Map size={20} />, path: '/tracking' },
            { name: 'Carriers', icon: <Truck size={20} />, path: '/carriers' },
            { name: 'Customers', icon: <Users size={20} />, path: '/customers' },
            { name: 'Facilities', icon: <Warehouse size={20} />, path: '/facilities' },
            { name: 'Billing', icon: <Receipt size={20} />, path: '/billing' },
            { name: 'Organization', icon: <Building2 size={20} />, path: '/organization' },
        ],
        WAREHOUSE_MANAGER: [
            { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
            { name: 'Inventory', icon: <Package size={20} />, path: '/inventory' },
            { name: 'Orders', icon: <Warehouse size={20} />, path: '/orders' },
        ],
        DRIVER: [
            { name: 'My Deliveries', icon: <Truck size={20} />, path: '/' },
        ],
        CUSTOMER: [
            { name: 'Track Orders', icon: <Warehouse size={20} />, path: '/' },
            { name: 'New Order', icon: <Package size={20} />, path: '/new-order' },
            { name: 'Billing', icon: <Receipt size={20} />, path: '/billing' },
        ]
    };

    const currentMenu = menuItems[user?.role] || [];

    return (
        <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen sticky top-0 z-50">
            <div className="p-6 border-b border-slate-800/50">
                <h2 className="text-xl font-bold text-white flex items-center gap-3">
                    <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/20">
                        <Truck className="text-white w-5 h-5" />
                    </div>
                    SmartLog
                </h2>
            </div>

            <nav className="flex-1 px-4 space-y-1.5 py-6 overflow-y-auto custom-scrollbar">
                {currentMenu.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${isActive
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                                : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                            }`
                        }
                    >
                        <span className="transition-transform duration-300 group-hover:scale-110">
                            {item.icon}
                        </span>
                        <span className="font-medium text-sm">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800/50 bg-slate-900/50 backdrop-blur-md">
                <div className="bg-slate-800/40 rounded-2xl p-4 mb-4 border border-slate-700/30">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mb-2">User Role</p>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                            {user?.username?.[0]?.toUpperCase() || 'A'}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-white truncate">{user?.role?.replace('_', ' ')}</p>
                            <p className="text-xs text-slate-500 truncate">{user?.username}</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-4 py-3 text-slate-400 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-all duration-300 group"
                >
                    <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium text-sm">Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
