import React, { useState } from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import TMSTable from '../../components/TMS/TMSTable';
import { Plus, Search, ShieldCheck, MapPin, Truck, X, CheckCircle } from 'lucide-react';

const initCarriers = [
    { name: 'Swift Transporters', fleet: 24, coverage: 'National', rating: '4.8', status: 'Active' },
    { name: 'Blue Way Logistics', fleet: 12, coverage: 'Regional', rating: '4.5', status: 'Active' },
    { name: 'Rapid Freight', fleet: 45, coverage: 'International', rating: '4.2', status: 'Under Review' },
    { name: 'Green Mile Haulers', fleet: 8, coverage: 'Local', rating: '4.9', status: 'Active' },
];

const OnboardCarrierModal = ({ onClose, onSave }) => {
    const [form, setForm] = useState({ name: '', fleet: '', coverage: 'National', status: 'Under Review' });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...form, rating: '5.0' }); // Default rating for new carriers
        onClose();
    };

    const inputCls = "w-full px-4 py-2.5 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 focus:outline-none placeholder:text-slate-600 transition-colors";
    const labelCls = "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/60">
                    <div>
                        <h2 className="text-lg font-bold text-white">Onboard Carrier</h2>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className={labelCls}>Carrier Name</label>
                        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Express Haulers" className={inputCls} required />
                    </div>
                    <div>
                        <label className={labelCls}>Fleet Size</label>
                        <input type="number" value={form.fleet} onChange={e => setForm({ ...form, fleet: e.target.value })} placeholder="Number of vehicles" className={inputCls} required />
                    </div>
                    <div>
                        <label className={labelCls}>Coverage Area</label>
                        <select value={form.coverage} onChange={e => setForm({ ...form, coverage: e.target.value })} className={inputCls}>
                            <option>Local</option>
                            <option>Regional</option>
                            <option>National</option>
                            <option>International</option>
                        </select>
                    </div>
                    <div className="flex justify-end pt-4 gap-3">
                        <button type="button" onClick={onClose} className="px-5 py-2.5 text-slate-400 hover:text-white rounded-xl text-sm font-medium transition-all">Cancel</button>
                        <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95">
                            <CheckCircle className="w-4 h-4" /> Onboard Partner
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const Carriers = () => {
    const [carriers, setCarriers] = useState(initCarriers);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState('');

    const handleAdd = (form) => {
        setCarriers([form, ...carriers]);
    };

    const filtered = carriers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <DashboardLayout title="Carriers">
            {showModal && <OnboardCarrierModal onClose={() => setShowModal(false)} onSave={handleAdd} />}
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Carrier Network</h2>
                        <p className="text-slate-400 text-sm mt-1">Manage and monitor your logistics partners</p>
                    </div>
                    <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all duration-300 active:scale-95">
                        <Plus className="w-4 h-4" />
                        <span>Onboard Carrier</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: 'Total Carriers', value: carriers.length, sub: '+4 this month', icon: <Truck className="w-5 h-5" />, color: 'bg-blue-500' },
                        { label: 'Compliance Rate', value: '98.2%', sub: 'Across fleet', icon: <ShieldCheck className="w-5 h-5" />, color: 'bg-green-500' },
                        { label: 'Cities Covered', value: '42', sub: 'Major hubs', icon: <MapPin className="w-5 h-5" />, color: 'bg-purple-500' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-slate-800/40 border border-slate-700/30 p-6 rounded-2xl flex items-center gap-4 hover:border-slate-600/50 transition-all">
                            <div className={`w-12 h-12 ${stat.color}/10 rounded-xl flex items-center justify-center text-white`}>
                                <div className={`p-2 rounded-lg ${stat.color}/20 text-white`}>
                                    {stat.icon}
                                </div>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                                <p className="text-xl font-bold text-white">{stat.value}</p>
                                <p className="text-[10px] text-slate-400 font-medium mt-0.5">{stat.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-between bg-slate-800/40 p-5 rounded-2xl border border-slate-700/30 backdrop-blur-sm">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search carriers..."
                            className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 pl-12 pr-4 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 hover:border-slate-600 transition-colors"
                        />
                    </div>
                </div>

                <TMSTable
                    headers={['Carrier Name', 'Fleet Size', 'Coverage', 'Rating', 'Status', '']}
                    data={filtered}
                    renderRow={(carrier) => (
                        <>
                            <td className="px-6 py-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-slate-700/50 flex items-center justify-center font-bold text-xs text-slate-300 border border-slate-600/30">
                                        {carrier.name.charAt(0)}
                                    </div>
                                    <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{carrier.name}</span>
                                </div>
                            </td>
                            <td className="px-6 py-5 text-sm text-slate-300 font-medium">{carrier.fleet} vehicles</td>
                            <td className="px-6 py-5 text-sm text-slate-400">{carrier.coverage}</td>
                            <td className="px-6 py-5">
                                <div className="flex items-center gap-1.5 text-amber-500">
                                    <span className="text-sm font-bold">{carrier.rating}</span>
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" /></svg>
                                </div>
                            </td>
                            <td className="px-6 py-5">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${carrier.status === 'Active' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-slate-500/10 text-slate-500 border-slate-500/20'
                                    }`}>
                                    {carrier.status}
                                </span>
                            </td>
                            <td className="px-6 py-5 text-right">
                                <button className="text-[10px] font-bold text-blue-400 uppercase tracking-widest hover:text-white transition-colors">Manage →</button>
                            </td>
                        </>
                    )}
                />
            </div>
        </DashboardLayout>
    );
};

export default Carriers;
