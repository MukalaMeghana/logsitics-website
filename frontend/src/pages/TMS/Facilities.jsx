import React, { useState } from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import TMSTable from '../../components/TMS/TMSTable';
import { Warehouse, MapPin, Layers, Wifi, X, CheckCircle } from 'lucide-react';

const initFacilities = [
    { name: 'Mumbai Hub', type: 'Distribution Center', city: 'Mumbai', utilization: '82', status: 'Online' },
    { name: 'Pune Warehouse', type: 'Fulfillment Center', city: 'Pune', utilization: '45', status: 'Online' },
    { name: 'Bangalore Station', type: 'Last Mile Hub', city: 'Bangalore', utilization: '94', status: 'Nearing Capacity' },
    { name: 'Chennai Port Hub', type: 'Transit Point', city: 'Chennai', utilization: '12', status: 'Online' },
];

const RegisterFacilityModal = ({ onClose, onSave }) => {
    const [form, setForm] = useState({ name: '', type: 'Distribution Center', city: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...form, utilization: '0', status: 'Online' }); // Default values for new facility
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
                        <h2 className="text-lg font-bold text-white">Register Facility</h2>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className={labelCls}>Facility Name</label>
                        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Delhi Central Hub" className={inputCls} required />
                    </div>
                    <div>
                        <label className={labelCls}>Facility Type</label>
                        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className={inputCls}>
                            <option>Distribution Center</option>
                            <option>Fulfillment Center</option>
                            <option>Transit Point</option>
                            <option>Last Mile Hub</option>
                        </select>
                    </div>
                    <div>
                        <label className={labelCls}>City / Location</label>
                        <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} placeholder="e.g. New Delhi" className={inputCls} required />
                    </div>
                    <div className="flex justify-end pt-4 gap-3">
                        <button type="button" onClick={onClose} className="px-5 py-2.5 text-slate-400 hover:text-white rounded-xl text-sm font-medium transition-all">Cancel</button>
                        <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95">
                            <CheckCircle className="w-4 h-4" /> Register Facility
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const Facilities = () => {
    const [facilities, setFacilities] = useState(initFacilities);
    const [showModal, setShowModal] = useState(false);

    const handleAdd = (form) => {
        setFacilities([...facilities, form]);
    };

    return (
        <DashboardLayout title="Facilities">
            {showModal && <RegisterFacilityModal onClose={() => setShowModal(false)} onSave={handleAdd} />}
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Network Facilities</h2>
                        <p className="text-slate-400 text-sm mt-1">Monitor capacity and status across your hubs</p>
                    </div>
                    <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all duration-300 active:scale-95">
                        <Warehouse className="w-4 h-4" />
                        <span>Register Facility</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {facilities.map(f => (
                        <div key={f.name} className="bg-slate-800/40 border border-slate-700/30 p-6 rounded-3xl group hover:border-blue-500/30 hover:bg-slate-800/60 transition-all duration-500 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600 opacity-0 group-hover:opacity-5 -mr-8 -mt-8 rounded-full blur-2xl transition-opacity"></div>

                            <div className="flex items-start justify-between mb-6">
                                <div className="w-12 h-12 bg-slate-900 border border-slate-700 flex items-center justify-center text-blue-500 rounded-2xl shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                                    <Warehouse className="w-6 h-6" />
                                </div>
                                <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border text-center whitespace-nowrap ${f.status === 'Online' ? 'bg-green-500/10 text-green-500 border-green-500/20 animate-pulse' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                    }`}>
                                    {f.status}
                                </div>
                            </div>

                            <h4 className="text-lg font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{f.name}</h4>
                            <p className="text-xs text-slate-500 font-medium mb-6 uppercase tracking-wider">{f.type}</p>

                            <div className="space-y-4 pt-6 border-t border-slate-700/30">
                                <div className="flex items-center text-xs text-slate-400 font-medium">
                                    <MapPin className="w-4 h-4 mr-3 text-slate-500" />
                                    {f.city}
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                                        <span className="text-slate-500">Utilization</span>
                                        <span className={`${parseInt(f.utilization) > 80 ? 'text-amber-500' : 'text-blue-400'}`}>{f.utilization}%</span>
                                    </div>
                                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-1000 ${parseInt(f.utilization) > 80 ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.5)]'}`}
                                            style={{ width: `${f.utilization}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Facilities;
