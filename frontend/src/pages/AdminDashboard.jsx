import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Truck, Warehouse, Package, TrendingUp } from 'lucide-react';
import api from '../services/api';

import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend
);

const StatCard = ({ title, value, icon, color }) => (
    <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl shadow-xl">
        <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl ${color} bg-opacity-20`}>
                {React.cloneElement(icon, { className: color.replace('bg-', 'text-') })}
            </div>
            <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-full">+12%</span>
        </div>
        <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
    </div>
);

const AdminDashboard = () => {
    const [statsData, setStatsData] = useState({
        total_orders: 0,
        active_warehouses: 0,
        vehicles_in_transit: 0,
        revenue: 0,
        pending_invoices: 0
    });
    const [loading, setLoading] = useState(true);

    const chartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                fill: true,
                label: 'Processed Units',
                data: [120, 190, 300, 250, 200, 350, 280],
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
        },
        scales: {
            y: {
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                ticks: { color: 'rgba(255, 255, 255, 0.5)' },
            },
            x: {
                grid: { display: false },
                ticks: { color: 'rgba(255, 255, 255, 0.5)' },
            },
        },
    };

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('core/dashboard-stats/');
                setStatsData(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching dashboard stats:", err);
                setLoading(false);
            }
        };

        fetchStats();
        const interval = setInterval(fetchStats, 5000); // Refresh every 5 seconds
        return () => clearInterval(interval);
    }, []);

    const stats = [
        { title: 'Total Orders', value: statsData.total_orders.toLocaleString(), icon: <Package />, color: 'bg-blue-500' },
        { title: 'Active Warehouses', value: statsData.active_warehouses.toString(), icon: <Warehouse />, color: 'bg-purple-500' },
        { title: 'Vehicles In Transit', value: statsData.vehicles_in_transit.toString(), icon: <Truck />, color: 'bg-orange-500' },
        { title: 'Revenue', value: `$${statsData.revenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, icon: <TrendingUp />, color: 'bg-green-500' },
    ];

    return (
        <div className="p-8">
            <header className="mb-10">
                <h1 className="text-3xl font-bold text-white">Logistics Overview</h1>
                <p className="text-slate-400 mt-2">Real-time performance metrics</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {loading && statsData.total_orders === 0 ? (
                    <div className="col-span-full py-12 text-center text-slate-500 animate-pulse">
                        Synchronizing real-time data...
                    </div>
                ) : stats.map((stat, idx) => (
                    <StatCard key={idx} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-slate-800 border border-slate-700 p-8 rounded-2xl shadow-xl min-h-[400px]">
                    <h2 className="text-xl font-bold text-white mb-6">Recent Deliveries</h2>
                    <div className="space-y-4 text-slate-400">
                        {loading && !statsData.recent_activity ? (
                            <p className="text-sm">Loading recent activity...</p>
                        ) : statsData.recent_activity && statsData.recent_activity.length > 0 ? (
                            statsData.recent_activity.map(activity => (
                                <div key={activity.id} className="flex justify-between items-center p-3 bg-slate-900/50 rounded-xl border border-slate-700">
                                    <div>
                                        <p className="text-white font-bold text-sm">Order #{activity.id}</p>
                                        <p className="text-xs text-slate-500 truncate w-48">{activity.delivery_address}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded-full ${
                                            activity.status === 'DELIVERED' ? 'bg-green-500/20 text-green-400' : 
                                            activity.status === 'IN_TRANSIT' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-700 text-slate-400'
                                        }`}>{activity.status}</span>
                                        <p className="text-xs text-slate-500 mt-1">{new Date(activity.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm">No recent deliveries found.</p>
                        )}
                    </div>
                </div>
                <div className="bg-slate-800 border border-slate-700 p-8 rounded-2xl shadow-xl min-h-[400px] flex flex-col">
                    <h2 className="text-xl font-bold text-white mb-6">Warehouse Performance</h2>
                    <div className="flex-grow flex items-center justify-center relative w-full h-full">
                        <Line data={chartData} options={chartOptions} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
