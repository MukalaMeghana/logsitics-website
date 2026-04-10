import React, { useState } from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import { Route, Calendar, Shield, Zap, Plus, Search, Filter, MoreHorizontal, Clock, ArrowRight, X, MapPin, User, Truck, AlertCircle, CheckCircle } from 'lucide-react';

const loads = [
    { id: 'LOD-1029', route: 'MUM → PNQ', vehicle: 'MH-12-QE-4592', driver: 'Rahul Sharma', priority: 'High', schedule: '24 Oct, 09:00', status: 'Scheduled' },
    { id: 'LOD-1028', route: 'MAA → BLR', vehicle: 'KA-01-MG-8821', driver: 'Suresh Kumar', priority: 'Urgent', schedule: '24 Oct, 10:30', status: 'Planning' },
    { id: 'LOD-1027', route: 'DEL → NDL', vehicle: 'DL-04-AA-1029', driver: 'Amit Singh', priority: 'Standard', schedule: '25 Oct, 08:00', status: 'Draft' },
];

// ─── Assign Modal ───────────────────────────────────────────────────────────
const assignableCars = ['MH-12-QE-4592', 'KA-01-MG-8821', 'DL-04-AA-1029', 'TN-09-BZ-3344', 'UP-23-CX-7810'];
const assignableDrivers = ['Rahul Sharma', 'Suresh Kumar', 'Amit Singh', 'Priya Nair', 'Vivek Rao'];

const AssignModal = ({ load, onClose, onSave }) => {
    const [vehicle, setVehicle] = useState(load.vehicle === '—' ? '' : load.vehicle);
    const [driver, setDriver] = useState(load.driver === '—' ? '' : load.driver);

    const inputCls = "w-full px-4 py-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 focus:outline-none hover:border-slate-600 transition-colors";
    const labelCls = "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2";

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(load.id, { vehicle: vehicle || '—', driver: driver || '—', status: 'Assigned' });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl shadow-slate-950/80 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-8 py-6 border-b border-slate-800/60">
                    <div>
                        <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">{load.id}</p>
                        <h2 className="text-xl font-bold text-white">Assign Resources</h2>
                        <p className="text-slate-400 text-xs mt-1">Route: <span className="font-bold text-slate-300">{load.route}</span></p>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">
                    <div>
                        <label className={labelCls}>Assign Vehicle</label>
                        <div className="relative">
                            <Truck className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                            <select value={vehicle} onChange={e => setVehicle(e.target.value)} className={`${inputCls} pl-10 appearance-none`}>
                                <option value="">— Select Vehicle —</option>
                                {assignableCars.map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className={labelCls}>Assign Driver</label>
                        <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                            <select value={driver} onChange={e => setDriver(e.target.value)} className={`${inputCls} pl-10 appearance-none`}>
                                <option value="">— Select Driver —</option>
                                {assignableDrivers.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-4 py-3 bg-blue-500/5 border border-blue-500/20 rounded-xl">
                        <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0" />
                        <p className="text-xs text-slate-400">Status will be updated to <span className="font-bold text-blue-400">Assigned</span> upon saving.</p>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800/60">
                        <button type="button" onClick={onClose} className="px-5 py-2.5 text-slate-400 hover:text-white border border-slate-700/50 hover:border-slate-600 rounded-xl text-sm font-medium transition-all">
                            Cancel
                        </button>
                        <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95">
                            <CheckCircle className="w-4 h-4" />
                            Confirm Assignment
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// ─── New Plan Modal ──────────────────────────────────────────────────────────
const NewPlanModal = ({ onClose, onSave }) => {
    const [form, setForm] = useState({
        origin: '',
        destination: '',
        vehicle: '',
        driver: '',
        priority: 'Standard',
        scheduleDate: '',
        scheduleTime: '',
        notes: '',
    });

    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(form);
        onClose();
    };

    const inputCls = "w-full px-4 py-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 focus:outline-none placeholder:text-slate-600 hover:border-slate-600 transition-colors";
    const labelCls = "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl shadow-slate-950/80 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-8 py-6 border-b border-slate-800/60">
                    <div>
                        <h2 className="text-xl font-bold text-white">Create New Load Plan</h2>
                        <p className="text-slate-400 text-xs mt-1">Fill in the details to schedule a new shipment</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="px-8 py-6 space-y-6">
                    {/* Route */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelCls}>Origin</label>
                            <div className="relative">
                                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                <input
                                    type="text"
                                    name="origin"
                                    value={form.origin}
                                    onChange={handleChange}
                                    placeholder="e.g. Mumbai, MH"
                                    className={`${inputCls} pl-10`}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className={labelCls}>Destination</label>
                            <div className="relative">
                                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500 pointer-events-none" />
                                <input
                                    type="text"
                                    name="destination"
                                    value={form.destination}
                                    onChange={handleChange}
                                    placeholder="e.g. Pune, MH"
                                    className={`${inputCls} pl-10`}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Vehicle & Driver */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelCls}>Vehicle</label>
                            <div className="relative">
                                <Truck className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                <input
                                    type="text"
                                    name="vehicle"
                                    value={form.vehicle}
                                    onChange={handleChange}
                                    placeholder="e.g. MH-12-QE-4592"
                                    className={`${inputCls} pl-10`}
                                />
                            </div>
                        </div>
                        <div>
                            <label className={labelCls}>Driver</label>
                            <div className="relative">
                                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                <input
                                    type="text"
                                    name="driver"
                                    value={form.driver}
                                    onChange={handleChange}
                                    placeholder="e.g. Rahul Sharma"
                                    className={`${inputCls} pl-10`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Priority & Schedule */}
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className={labelCls}>Priority</label>
                            <select
                                name="priority"
                                value={form.priority}
                                onChange={handleChange}
                                className={inputCls}
                            >
                                <option value="Standard">Standard</option>
                                <option value="High">High</option>
                                <option value="Urgent">Urgent</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelCls}>Schedule Date</label>
                            <input
                                type="date"
                                name="scheduleDate"
                                value={form.scheduleDate}
                                onChange={handleChange}
                                className={inputCls}
                                required
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Schedule Time</label>
                            <input
                                type="time"
                                name="scheduleTime"
                                value={form.scheduleTime}
                                onChange={handleChange}
                                className={inputCls}
                            />
                        </div>
                    </div>

                    {/* Notes */}
                    <div>
                        <label className={labelCls}>Notes (optional)</label>
                        <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Any special handling instructions or remarks..."
                            className={`${inputCls} resize-none`}
                        />
                    </div>

                    {/* Priority indicator */}
                    {form.priority === 'Urgent' && (
                        <div className="flex items-center gap-3 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                            <p className="text-xs text-red-400 font-medium">Urgent plans will be dispatched immediately and override existing schedules.</p>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800/60">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 text-slate-400 hover:text-white border border-slate-700/50 hover:border-slate-600 rounded-xl text-sm font-medium transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                        >
                            <Plus className="w-4 h-4" />
                            Create Plan
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const Planning = () => {
    const [showModal, setShowModal] = useState(false);
    const [planList, setPlanList] = useState(loads);
    const [assignLoad, setAssignLoad] = useState(null);

    const handleSave = (form) => {
        const origin = form.origin.split(',')[0].toUpperCase().substring(0, 3);
        const dest = form.destination.split(',')[0].toUpperCase().substring(0, 3);
        const newPlan = {
            id: `LOD-${1030 + planList.length}`,
            route: `${origin} → ${dest}`,
            vehicle: form.vehicle || '—',
            driver: form.driver || '—',
            priority: form.priority,
            schedule: form.scheduleDate
                ? `${new Date(form.scheduleDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}, ${form.scheduleTime || '09:00'}`
                : '—',
            status: 'Draft',
        };
        setPlanList(prev => [newPlan, ...prev]);
    };

    const handleAssignSave = (loadId, updates) => {
        setPlanList(prev => prev.map(l => l.id === loadId ? { ...l, ...updates } : l));
    };

    return (
        <DashboardLayout title="Load Planning">
            {showModal && (
                <NewPlanModal onClose={() => setShowModal(false)} onSave={handleSave} />
            )}
            {assignLoad && (
                <AssignModal
                    load={assignLoad}
                    onClose={() => setAssignLoad(null)}
                    onSave={handleAssignSave}
                />
            )}

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
                            Planning Workspace
                            <span className="text-[10px] bg-blue-600/20 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded-full uppercase tracking-widest font-bold">Beta v2.0</span>
                        </h2>
                        <p className="text-slate-400 text-xs mt-1 flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-blue-500" />
                            Next scheduled optimization in 12 minutes
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/40 hover:bg-slate-800 border border-slate-700/50 text-white rounded-xl text-sm font-bold transition-all duration-300 active:scale-95 group">
                            <Zap className="w-4 h-4 text-amber-400 group-hover:scale-125 transition-transform" />
                            <span>Auto-Optimize</span>
                        </button>
                        <button
                            onClick={() => setShowModal(true)}
                            className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-xl shadow-blue-600/30 transition-all duration-300 active:scale-95"
                        >
                            <Plus className="w-4 h-4" />
                            <span>New Plan</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-5">
                    {/* Left Column: List */}
                    <div className="col-span-12 lg:col-span-8 space-y-3">
                        <div className="flex items-center gap-3 bg-slate-800/20 p-1.5 rounded-xl border border-slate-700/30">
                            <div className="relative flex-1">
                                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input type="text" placeholder="Filter load plans..." className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-300 focus:outline-none focus:border-blue-500/50" />
                            </div>
                            <button className="p-2 bg-slate-800/60 rounded-lg text-slate-400 hover:text-white border border-slate-700/50">
                                <Filter className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-3">
                            {planList.map((load, i) => (
                                <div key={i} className="bg-slate-800/40 border border-slate-700/30 rounded-2xl p-4 group hover:border-blue-500/30 transition-all duration-500 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 opacity-0 group-hover:opacity-5 -mr-16 -mt-16 rounded-full blur-3xl transition-opacity"></div>

                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-700 group-hover:border-blue-500/50 transition-colors">
                                                <Calendar className="w-5 h-5 text-blue-500" />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-bold text-sm group-hover:text-blue-400 transition-colors">{load.route}</h4>
                                                <p className="text-[10px] text-slate-500 font-medium">{load.id} • {load.schedule}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${load.priority === 'Urgent' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                load.priority === 'High' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                                    'bg-blue-500/10 text-blue-500 border-blue-500/20'
                                                }`}>
                                                {load.priority}
                                            </span>
                                            <button className="text-slate-600 hover:text-white transition-colors">
                                                <MoreHorizontal className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4 pt-3 border-t border-slate-700/30">
                                        <div>
                                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">Vehicle</p>
                                            <p className="text-xs text-slate-300 font-semibold">{load.vehicle}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">Driver</p>
                                            <p className="text-xs text-slate-300 font-semibold">{load.driver}</p>
                                        </div>
                                        <div className="text-right">
                                            {load.status === 'Assigned' ? (
                                                <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest flex items-center justify-end gap-1">
                                                    <CheckCircle className="w-4 h-4" /> Assigned
                                                </span>
                                            ) : (
                                                <button
                                                    onClick={() => setAssignLoad(load)}
                                                    className="text-sm font-bold text-blue-500 hover:text-white flex items-center justify-end gap-1 group/btn transition-colors"
                                                >
                                                    Assign <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: AI Assistant */}
                    <div className="col-span-12 lg:col-span-4 space-y-4">
                        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-5 shadow-2xl shadow-blue-900/40 relative overflow-hidden">
                            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>
                            <div className="relative z-10">
                                <h3 className="text-base font-bold text-white mb-2">Smart Pilot</h3>
                                <p className="text-blue-100 text-xs leading-relaxed mb-4">
                                    Detected 4 potential route optimizations that could save up to <strong>$1,240</strong> in fuel costs this week.
                                </p>
                                <button className="w-full py-2.5 bg-white text-blue-600 rounded-xl text-sm font-bold shadow-lg hover:bg-blue-50 transition-all active:scale-95">
                                    Review Suggestions
                                </button>
                            </div>
                        </div>

                        <div className="bg-slate-800/40 border border-slate-700/30 rounded-2xl p-5">
                            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Resources</h3>
                            <div className="space-y-4">
                                {[
                                    { label: 'Available Drivers', value: 18, color: 'bg-green-500' },
                                    { label: 'Standby Vehicles', value: 4, color: 'bg-blue-500' },
                                    { label: 'Active Facilities', value: 6, color: 'bg-purple-500' },
                                ].map((res, i) => (
                                    <div key={i}>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="text-xs text-slate-300">{res.label}</span>
                                            <span className="text-xs font-bold text-white">{res.value}</span>
                                        </div>
                                        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${res.color}`}
                                                style={{ width: `${(res.value / 20) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Planning;
