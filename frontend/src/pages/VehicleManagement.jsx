import React, { useState, useEffect } from 'react';
import { Truck, Plus, Search, Activity } from 'lucide-react';
import api from '../services/api';

const VehicleManagement = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        try {
            const response = await api.get('core/vehicles/');
            setVehicles(response.data);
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
                    <h1 className="text-3xl font-bold text-white">Vehicles</h1>
                    <p className="text-slate-400 mt-1">Fleet management and tracking</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold transition-all">
                    <Plus size={20} />
                    Add Vehicle
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    <p className="text-slate-500">Loading fleet...</p>
                ) : vehicles.map((v) => (
                    <div key={v.id} className="bg-slate-800 border border-slate-700 p-6 rounded-2xl shadow-xl hover:border-slate-500 transition-all group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 bg-orange-500/10 rounded-xl text-orange-500">
                                <Truck size={24} />
                            </div>
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${v.status === 'AVAILABLE' ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-500'
                                }`}>
                                {v.status}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-1">{v.registration_number}</h3>
                        <p className="text-slate-400 text-sm mb-4">{v.vehicle_type}</p>

                        <div className="space-y-3 pt-4 border-t border-slate-700">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Capacity</span>
                                <span className="text-slate-300 font-semibold">{v.capacity_weight} kg</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Fuel Type</span>
                                <span className="text-slate-300 font-semibold">{v.fuel_type}</span>
                            </div>
                        </div>

                        <button className="w-full mt-6 py-2.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl border border-slate-700 transition-all">
                            Fleet Details
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VehicleManagement;
