import React, { useState } from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import TMSTable from '../../components/TMS/TMSTable';
import { MoreHorizontal, Filter, Download, Plus, X, MapPin, User, Truck, Package, Calendar, AlertCircle, CheckCircle, Building2 } from 'lucide-react';

const initShipments = [
    { id: 'ORD-7892', customer: 'Global Motors', origin: 'Mumbai, MH', destination: 'Pune, MH', status: 'In Transit', date: 'Oct 24, 2023', weight: '1,200 kg', type: 'Freight' },
    { id: 'ORD-7891', customer: 'TechCorp Ltd', origin: 'Chennai, TN', destination: 'Bangalore, KA', status: 'Delivered', date: 'Oct 23, 2023', weight: '340 kg', type: 'Express' },
    { id: 'ORD-7890', customer: 'QuickFlow Systems', origin: 'Delhi, DL', destination: 'Noida, UP', status: 'Pending', date: 'Oct 25, 2023', weight: '85 kg', type: 'Standard' },
    { id: 'ORD-7889', customer: 'Apex Logistics', origin: 'Hyderabad, TS', destination: 'Secunderabad, TS', status: 'Scheduled', date: 'Oct 26, 2023', weight: '520 kg', type: 'Freight' },
];

// ─── CSV Export ───────────────────────────────────────────────────────────────
const exportCSV = (data) => {
    const headers = ['Shipment ID', 'Customer', 'Origin', 'Destination', 'Status', 'Date', 'Weight', 'Type'];
    const rows = data.map(s => [s.id, s.customer, s.origin, s.destination, s.status, s.date, s.weight, s.type]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shipments_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
};

// ─── Create Shipment Modal ────────────────────────────────────────────────────
const CreateShipmentModal = ({ onClose, onSave }) => {
    const [form, setForm] = useState({
        customer: '', origin: '', destination: '',
        type: 'Standard', weight: '', priority: 'Normal',
        scheduledDate: '', notes: '', carrier: '', driver: '',
    });
    const [step, setStep] = useState(1);

    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(form);
        onClose();
    };

    const inputCls = "w-full px-4 py-2.5 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 focus:outline-none placeholder:text-slate-600 hover:border-slate-600 transition-colors";
    const labelCls = "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-8 py-5 border-b border-slate-800/60">
                    <div>
                        <h2 className="text-lg font-bold text-white">Create New Shipment</h2>
                        <p className="text-slate-400 text-xs mt-0.5">Fill in shipment details below</p>
                    </div>
                    <div className="flex items-center gap-4">
                        {/* Step Indicator */}
                        <div className="flex items-center gap-2">
                            {[1, 2].map(s => (
                                <button key={s} onClick={() => setStep(s)}
                                    className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${step === s ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
                                    {s}
                                </button>
                            ))}
                        </div>
                        <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">
                    {step === 1 && (
                        <>
                            {/* Step 1: Route & Cargo */}
                            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Step 1 — Route & Cargo</p>

                            <div>
                                <label className={labelCls}>Customer / Company</label>
                                <div className="relative">
                                    <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                    <input name="customer" value={form.customer} onChange={handleChange} placeholder="e.g. Acme Corp" className={`${inputCls} pl-10`} required />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className={labelCls}>Origin</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                        <input name="origin" value={form.origin} onChange={handleChange} placeholder="City, State" className={`${inputCls} pl-10`} required />
                                    </div>
                                </div>
                                <div>
                                    <label className={labelCls}>Destination</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500 pointer-events-none" />
                                        <input name="destination" value={form.destination} onChange={handleChange} placeholder="City, State" className={`${inputCls} pl-10`} required />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className={labelCls}>Shipment Type</label>
                                    <select name="type" value={form.type} onChange={handleChange} className={inputCls}>
                                        <option>Standard</option>
                                        <option>Express</option>
                                        <option>Freight</option>
                                        <option>Cold Chain</option>
                                    </select>
                                </div>
                                <div>
                                    <label className={labelCls}>Priority</label>
                                    <select name="priority" value={form.priority} onChange={handleChange} className={inputCls}>
                                        <option>Normal</option>
                                        <option>High</option>
                                        <option>Urgent</option>
                                    </select>
                                </div>
                                <div>
                                    <label className={labelCls}>Weight (kg)</label>
                                    <div className="relative">
                                        <Package className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                        <input name="weight" value={form.weight} onChange={handleChange} type="number" placeholder="e.g. 500" className={`${inputCls} pl-10`} />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className={labelCls}>Scheduled Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                    <input name="scheduledDate" value={form.scheduledDate} onChange={handleChange} type="date" className={`${inputCls} pl-10`} required />
                                </div>
                            </div>

                            <div className="flex justify-end pt-2 border-t border-slate-800/60">
                                <button type="button" onClick={() => setStep(2)}
                                    className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95">
                                    Next: Carrier & Notes →
                                </button>
                            </div>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            {/* Step 2: Carrier & Notes */}
                            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Step 2 — Carrier & Notes</p>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className={labelCls}>Carrier</label>
                                    <div className="relative">
                                        <Truck className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                        <select name="carrier" value={form.carrier} onChange={handleChange} className={`${inputCls} pl-10 appearance-none`}>
                                            <option value="">— Select Carrier —</option>
                                            <option>Swift Transporters</option>
                                            <option>RapidMove Co.</option>
                                            <option>SafeHaul Freight</option>
                                            <option>BlueLine Express</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className={labelCls}>Assign Driver</label>
                                    <div className="relative">
                                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                        <select name="driver" value={form.driver} onChange={handleChange} className={`${inputCls} pl-10 appearance-none`}>
                                            <option value="">— Select Driver —</option>
                                            <option>Rahul Sharma</option>
                                            <option>Suresh Kumar</option>
                                            <option>Amit Singh</option>
                                            <option>Priya Nair</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className={labelCls}>Special Instructions / Notes</label>
                                <textarea name="notes" value={form.notes} onChange={handleChange} rows={3}
                                    placeholder="Handle with care, temperature requirements, customs info..."
                                    className={`${inputCls} resize-none`} />
                            </div>

                            {/* Summary Preview */}
                            <div className="bg-slate-800/30 border border-slate-700/30 rounded-2xl p-4 space-y-2">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Shipment Summary</p>
                                <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
                                    <div className="flex justify-between"><span className="text-slate-500">Customer</span><span className="text-slate-200 font-medium">{form.customer || '—'}</span></div>
                                    <div className="flex justify-between"><span className="text-slate-500">Type</span><span className="text-slate-200 font-medium">{form.type}</span></div>
                                    <div className="flex justify-between"><span className="text-slate-500">Route</span><span className="text-slate-200 font-medium">{form.origin && form.destination ? `${form.origin} → ${form.destination}` : '—'}</span></div>
                                    <div className="flex justify-between"><span className="text-slate-500">Priority</span><span className={`font-bold ${form.priority === 'Urgent' ? 'text-red-400' : form.priority === 'High' ? 'text-amber-400' : 'text-blue-400'}`}>{form.priority}</span></div>
                                </div>
                            </div>

                            {form.priority === 'Urgent' && (
                                <div className="flex items-center gap-3 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                                    <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                                    <p className="text-xs text-red-400">Urgent shipments are processed immediately and may incur additional fees.</p>
                                </div>
                            )}

                            <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                                <button type="button" onClick={() => setStep(1)}
                                    className="px-5 py-2.5 text-slate-400 hover:text-white border border-slate-700/50 hover:border-slate-600 rounded-xl text-sm font-medium transition-all">
                                    ← Back
                                </button>
                                <button type="submit"
                                    className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95">
                                    <CheckCircle className="w-4 h-4" />
                                    Create Shipment
                                </button>
                            </div>
                        </>
                    )}
                </form>
            </div>
        </div>
    );
};

// ─── Shipments Page ───────────────────────────────────────────────────────────
const statusColors = {
    'Delivered': 'bg-green-500/10 text-green-500 border-green-500/20',
    'In Transit': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    'Pending': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    'Scheduled': 'bg-slate-500/10 text-slate-400 border-slate-500/20',
};

const Shipments = () => {
    const [showModal, setShowModal] = useState(false);
    const [shipments, setShipments] = useState(initShipments);
    const [statusFilter, setStatusFilter] = useState('All Statuses');
    const [search, setSearch] = useState('');

    const handleCreate = (form) => {
        const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
        setShipments(prev => [{
            id: `ORD-${7893 + prev.length}`,
            customer: form.customer,
            origin: form.origin,
            destination: form.destination,
            status: 'Scheduled',
            date: form.scheduledDate ? new Date(form.scheduledDate).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : today,
            weight: form.weight ? `${Number(form.weight).toLocaleString()} kg` : '—',
            type: form.type,
        }, ...prev]);
    };

    const filtered = shipments.filter(s => {
        const matchStatus = statusFilter === 'All Statuses' || s.status === statusFilter;
        const matchSearch = s.id.toLowerCase().includes(search.toLowerCase()) ||
            s.customer.toLowerCase().includes(search.toLowerCase()) ||
            s.origin.toLowerCase().includes(search.toLowerCase()) ||
            s.destination.toLowerCase().includes(search.toLowerCase());
        return matchStatus && matchSearch;
    });

    return (
        <DashboardLayout title="Shipments">
            {showModal && <CreateShipmentModal onClose={() => setShowModal(false)} onSave={handleCreate} />}

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Manage Shipments</h2>
                        <p className="text-slate-400 text-sm mt-1">Track and manage your freight movements</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => exportCSV(filtered)}
                            className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 text-slate-300 hover:text-white rounded-xl text-sm font-medium transition-all duration-300 active:scale-95"
                        >
                            <Download className="w-4 h-4" />
                            <span>Export</span>
                        </button>
                        <button
                            onClick={() => setShowModal(true)}
                            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all duration-300 active:scale-95"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Create Shipment</span>
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-4 bg-slate-800/40 px-5 py-4 rounded-2xl border border-slate-700/30">
                    <div className="relative">
                        <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <select
                            value={statusFilter}
                            onChange={e => setStatusFilter(e.target.value)}
                            className="pl-10 pr-8 py-2.5 bg-slate-900/50 border border-slate-700/50 text-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 appearance-none cursor-pointer hover:border-slate-600 transition-colors"
                        >
                            {['All Statuses', 'In Transit', 'Delivered', 'Pending', 'Scheduled'].map(s => (
                                <option key={s}>{s}</option>
                            ))}
                        </select>
                    </div>
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search by ID, customer, city..."
                        className="px-5 py-2.5 bg-slate-900/50 border border-slate-700/50 text-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-80 placeholder:text-slate-600 hover:border-slate-600 transition-colors"
                    />
                    <span className="ml-auto text-[10px] text-slate-500 font-bold uppercase tracking-widest">{filtered.length} shipments</span>
                </div>

                <TMSTable
                    headers={['Shipment ID', 'Customer', 'Origin', 'Destination', 'Status', 'Date', '']}
                    data={filtered}
                    renderRow={(shipment) => (
                        <>
                            <td className="px-6 py-4 text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{shipment.id}</td>
                            <td className="px-6 py-4 text-sm text-slate-300 font-medium">{shipment.customer}</td>
                            <td className="px-6 py-4 text-sm text-slate-400">{shipment.origin}</td>
                            <td className="px-6 py-4 text-sm text-slate-400">{shipment.destination}</td>
                            <td className="px-6 py-4">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${statusColors[shipment.status] || statusColors['Scheduled']}`}>
                                    {shipment.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500 font-medium">{shipment.date}</td>
                            <td className="px-6 py-4 text-right">
                                <button className="p-2 text-slate-500 hover:text-white hover:bg-slate-700/50 rounded-lg transition-all">
                                    <MoreHorizontal className="w-5 h-5" />
                                </button>
                            </td>
                        </>
                    )}
                />
            </div>
        </DashboardLayout>
    );
};

export default Shipments;
