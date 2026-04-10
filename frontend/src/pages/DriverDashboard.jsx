import React, { useState, useEffect } from 'react';
import { Truck, MapPin, Navigation, CheckCircle, XCircle } from 'lucide-react';
import api from '../services/api';

const DriverDashboard = () => {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAssignments();
    }, []);

    const fetchAssignments = async () => {
        try {
            const response = await api.get('logistics/assignments/');
            setAssignments(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            await api.patch(`logistics/orders/${orderId}/`, { status: newStatus });
            fetchAssignments();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-8">
            <header className="mb-10">
                <h1 className="text-3xl font-bold text-white">Driver Console</h1>
                <p className="text-slate-400 mt-2">Active delivery assignments</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {assignments.map(as => (
                    <div key={as.id} className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-xl">
                        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
                            <span className="text-xs font-bold text-slate-500 uppercase">Order #{as.order_detail.id}</span>
                            <span className="bg-blue-500/10 text-blue-500 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                                {as.order_detail.status}
                            </span>
                        </div>
                        <div className="p-6">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="p-3 bg-slate-900 rounded-xl text-blue-500">
                                    <Navigation size={20} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-slate-500 font-bold uppercase">Destination</p>
                                    <p className="text-white font-semibold">{as.order_detail.delivery_address}</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => updateStatus(as.order_detail.id, 'IN_TRANSIT')}
                                    className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                                >
                                    <Truck size={18} /> Start
                                </button>
                                <button
                                    onClick={() => updateStatus(as.order_detail.id, 'DELIVERED')}
                                    className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                                >
                                    <CheckCircle size={18} /> Complete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DriverDashboard;
