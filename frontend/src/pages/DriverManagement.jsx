import React, { useState, useEffect } from 'react';
import { Users, Plus, Search, UserCheck, ShieldAlert } from 'lucide-react';
import api from '../services/api';

const DriverManagement = () => {
    const [drivers, setDrivers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDrivers();
    }, []);

    const fetchDrivers = async () => {
        try {
            const response = await api.get('core/drivers/');
            setDrivers(response.data);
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
                    <h1 className="text-3xl font-bold text-white">Drivers</h1>
                    <p className="text-slate-400 mt-1">Manage driver assignments and availability</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold transition-all">
                    <Plus size={20} />
                    Add Driver
                </button>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-xl">
                <table className="w-full text-left">
                    <thead className="bg-slate-900/50 text-slate-400 text-xs uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Driver Name</th>
                            <th className="px-6 py-4 font-semibold">License Number</th>
                            <th className="px-6 py-4 font-semibold">Assigned Vehicle</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {loading ? (
                            <tr><td colSpan="5" className="px-6 py-10 text-center text-slate-500">Loading data...</td></tr>
                        ) : drivers.map((d) => (
                            <tr key={d.id} className="hover:bg-slate-700/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-white font-bold">
                                            {d.user_name?.[0]?.toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-white">{d.user_name}</p>
                                            <p className="text-xs text-slate-500">ID: #{d.id}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-300 font-medium">{d.license_number}</td>
                                <td className="px-6 py-4 text-slate-300">Vehicle #{d.assigned_vehicle || 'None'}</td>
                                <td className="px-6 py-4">
                                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${d.status === 'AVAILABLE' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                                        }`}>
                                        {d.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-white transition-colors">Manage</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DriverManagement;
