import React, { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import api from '../services/api';

const WarehouseDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [inventory, setInventory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [ordersRes, invRes] = await Promise.all([
                    api.get('logistics/orders/'),
                    api.get('core/inventory/')
                ]);
                setOrders(ordersRes.data);
                setInventory(invRes.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
        const interval = setInterval(fetchData, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="p-8">
            <header className="mb-10">
                <h1 className="text-3xl font-bold text-white">Warehouse Operations</h1>
                <p className="text-slate-400 mt-2">Manage fulfillment and inventory levels</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                <div className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-2xl p-8">
                    <h2 className="text-xl font-bold text-white mb-6">Pending Dispatch</h2>
                    <div className="space-y-4">
                        {loading ? (
                            <p className="text-slate-500">Loading orders...</p>
                        ) : orders.filter(o => o.status === 'SCHEDULED' || o.status === 'PENDING').map(o => (
                            <div key={o.id} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                                <div>
                                    <p className="font-bold text-white">Order #{o.id}</p>
                                    <p className="text-xs text-slate-500">{o.delivery_address}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-xs font-bold text-blue-400 px-2 py-1 bg-blue-400/10 rounded tracking-wider">{o.status}</span>
                                    <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all">
                                        Dispatch
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8">
                    <h2 className="text-xl font-bold text-white mb-6">Low Stock Alerts</h2>
                    <div className="space-y-4">
                        {inventory.filter(i => i.quantity < 20).map(i => (
                            <div key={i.id} className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                                <AlertTriangle className="text-red-500" size={18} />
                                <div>
                                    <p className="text-sm font-bold text-white">{i.product_name}</p>
                                    <p className="text-xs text-red-500">Only {i.quantity} left</p>
                                </div>
                            </div>
                        ))}
                        {inventory.filter(i => i.quantity < 20).length === 0 && (
                            <p className="text-sm text-slate-500 italic">No inventory alerts.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WarehouseDashboard;
