import React, { useState, useEffect } from 'react';
import { Search, Package, MapPin, CheckCircle } from 'lucide-react';
import api from '../services/api';

const CustomerDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 10000); // Poll every 10 seconds
        return () => clearInterval(interval);
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get('logistics/orders/');
            setOrders(response.data);
        } catch (err) {
            console.error("Error fetching orders:", err);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'DELIVERED': return 'text-green-500 bg-green-500/10';
            case 'IN_TRANSIT': return 'text-blue-400 bg-blue-400/10';
            case 'PENDING': return 'text-orange-400 bg-orange-400/10';
            default: return 'text-slate-400 bg-slate-400/10';
        }
    }

    return (
        <div className="p-8 pb-20">
            <header className="mb-10">
                <h1 className="text-3xl font-bold text-white">Track Your Shipments</h1>
                <p className="text-slate-400 mt-2">Real-time status of your orders</p>
            </header>

            <div className="max-w-4xl space-y-6">
                {loading ? (
                    <p className="text-slate-500">Retrieving order history...</p>
                ) : orders.map(o => (
                    <div key={o.id} className="bg-slate-800 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-900/30">
                            <div>
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Order Number</span>
                                <h3 className="text-lg font-bold text-white">#{o.id}</h3>
                            </div>
                            <span className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase ${getStatusColor(o.status)}`}>
                                {o.status}
                            </span>
                        </div>

                        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="col-span-2">
                                <div className="relative mb-8 pt-2">
                                    <div className="absolute top-5 left-0 w-full h-1 bg-slate-700 rounded-full" />
                                    <div className={`absolute top-5 left-0 h-1 bg-blue-600 rounded-full transition-all duration-1000 ${o.status === 'DELIVERED' ? 'w-full' : o.status === 'IN_TRANSIT' ? 'w-2/3' : 'w-1/3'
                                        }`} />
                                    <div className="flex justify-between relative mt-2 text-[10px] font-bold text-slate-500">
                                        <div className="flex flex-col items-center">
                                            <div className="w-3 h-3 bg-blue-600 rounded-full ring-4 ring-blue-600/20 mb-2" />
                                            <span>ORDERED</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <div className={`w-3 h-3 rounded-full mb-2 ${o.status !== 'PENDING' ? 'bg-blue-600 ring-4 ring-blue-600/20' : 'bg-slate-700'}`} />
                                            <span>TRANSIT</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <div className={`w-3 h-3 rounded-full mb-2 ${o.status === 'DELIVERED' ? 'bg-blue-600 ring-4 ring-blue-600/20' : 'bg-slate-700'}`} />
                                            <span>DELIVERED</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4 border-t border-slate-700/50">
                                    <div className="flex items-start gap-3">
                                        <MapPin className="text-slate-500 mt-1" size={16} />
                                        <div>
                                            <p className="text-xs text-slate-500 font-bold uppercase">Delivery Address</p>
                                            <p className="text-sm text-slate-300 font-medium">{o.delivery_address}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50 flex flex-col justify-center text-center">
                                <div className="text-blue-500 mx-auto mb-2">
                                    <Clock size={32} />
                                </div>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Estimated Arrival</p>
                                <p className="text-xl font-bold text-white">Today, 5:30 PM</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Clock = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
);

export default CustomerDashboard;
