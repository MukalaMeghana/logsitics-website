import React, { useState, useEffect } from 'react';
import { Warehouse as WarehouseIcon, Plus, Search, MapPin } from 'lucide-react';
import api from '../services/api';

const WarehouseManagement = () => {
    const [warehouses, setWarehouses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchWarehouses();
    }, []);

    const fetchWarehouses = async () => {
        try {
            const response = await api.get('core/warehouses/');
            setWarehouses(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">Warehouses</h1>
                    <p className="text-slate-400 mt-1">Manage storage and distribution centers</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold transition-all">
                    <Plus size={20} />
                    Add Warehouse
                </button>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-xl">
                <div className="p-6 border-b border-slate-700 flex items-center gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search warehouses..."
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-12 pr-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <table className="w-full text-left">
                    <thead className="bg-slate-900/50 text-slate-400 text-xs uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Name & Location</th>
                            <th className="px-6 py-4 font-semibold">Capacity</th>
                            <th className="px-6 py-4 font-semibold">Manager</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {loading ? (
                            <tr><td colSpan="5" className="px-6 py-10 text-center text-slate-500">Loading data...</td></tr>
                        ) : warehouses.length === 0 ? (
                            <tr><td colSpan="5" className="px-6 py-10 text-center text-slate-500">No warehouses found.</td></tr>
                        ) : warehouses.map((w) => (
                            <tr key={w.id} className="hover:bg-slate-700/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                                            <WarehouseIcon size={18} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-white">{w.name}</p>
                                            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                                <MapPin size={12} /> {w.location_name}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-slate-300 font-medium">{w.capacity} m³</p>
                                    <div className="w-24 h-1.5 bg-slate-700 rounded-full mt-2 overflow-hidden">
                                        <div className="bg-blue-500 h-full w-[65%]" />
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-300 font-medium">Manager #{w.manager}</td>
                                <td className="px-6 py-4">
                                    <span className="bg-green-500/10 text-green-500 text-xs px-2.5 py-1 rounded-full font-bold">ACTIVE</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-white transition-colors px-2 py-1">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default WarehouseManagement;
