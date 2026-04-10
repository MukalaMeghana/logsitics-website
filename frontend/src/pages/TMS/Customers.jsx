import React, { useState } from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import TMSTable from '../../components/TMS/TMSTable';
import { UserPlus, Mail, Phone, Building2, X, CheckCircle } from 'lucide-react';

const initCustomers = [
    { name: 'Acme Corp', type: 'Enterprise', shipments: 142, revenue: '$45,200', contact: 'john@acme.com' },
    { name: 'Globex', type: 'Mid-Market', shipments: 56, revenue: '$18,900', contact: 'sarah@globex.org' },
    { name: 'Initech', type: 'Enterprise', shipments: 204, revenue: '$62,400', contact: 'peter@initech.com' },
    { name: 'Soylent Corp', type: 'Startup', shipments: 12, revenue: '$3,500', contact: 'mary@soylent.com' },
];

const AddCustomerModal = ({ onClose, onSave }) => {
    const [form, setForm] = useState({ name: '', type: 'Enterprise', contact: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(form);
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
                        <h2 className="text-lg font-bold text-white">Add Customer</h2>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className={labelCls}>Company Name</label>
                        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Wayne Enterprises" className={inputCls} required />
                    </div>
                    <div>
                        <label className={labelCls}>Account Type</label>
                        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className={inputCls}>
                            <option>Enterprise</option>
                            <option>Mid-Market</option>
                            <option>Startup</option>
                        </select>
                    </div>
                    <div>
                        <label className={labelCls}>Primary Contact Email</label>
                        <input type="email" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} placeholder="contact@company.com" className={inputCls} required />
                    </div>
                    <div className="flex justify-end pt-4 gap-3">
                        <button type="button" onClick={onClose} className="px-5 py-2.5 text-slate-400 hover:text-white rounded-xl text-sm font-medium transition-all">Cancel</button>
                        <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95">
                            <CheckCircle className="w-4 h-4" /> Add Customer
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const Customers = () => {
    const [customers, setCustomers] = useState(initCustomers);
    const [showModal, setShowModal] = useState(false);

    const handleAdd = (form) => {
        setCustomers([{ ...form, shipments: 0, revenue: '$0' }, ...customers]);
    };

    return (
        <DashboardLayout title="Customers">
            {showModal && <AddCustomerModal onClose={() => setShowModal(false)} onSave={handleAdd} />}
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Customer Base</h2>
                        <p className="text-slate-400 text-sm mt-1">Manage accounts and customer relationships</p>
                    </div>
                    <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all duration-300 active:scale-95">
                        <UserPlus className="w-4 h-4" />
                        <span>Add Customer</span>
                    </button>
                </div>

                <TMSTable
                    headers={['Customer Name', 'Account Type', 'Total Shipments', 'Total Revenue', 'Primary contact', '']}
                    data={customers}
                    renderRow={(customer) => (
                        <>
                            <td className="px-6 py-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-600/20 border border-blue-500/20 flex items-center justify-center font-bold text-blue-400 shadow-sm transition-transform group-hover:scale-110 duration-300">
                                        {customer.name.charAt(0)}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-bold text-white truncate group-hover:text-blue-400 transition-colors">{customer.name}</p>
                                        <p className="text-[10px] text-slate-500 flex items-center uppercase tracking-[0.2em] font-bold mt-1">
                                            <Building2 className="w-3 h-3 mr-1.5 text-blue-500/50" />
                                            {customer.type}
                                        </p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-5">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${customer.type === 'Enterprise' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                                    customer.type === 'Mid-Market' ? 'bg-slate-500/10 text-slate-400 border-slate-500/20' :
                                        'bg-green-500/10 text-green-400 border-green-500/20'
                                    }`}>
                                    {customer.type}
                                </span>
                            </td>
                            <td className="px-6 py-5 text-sm font-bold text-white">{customer.shipments}</td>
                            <td className="px-6 py-5 text-sm font-bold text-white tracking-tight">{customer.revenue}</td>
                            <td className="px-6 py-5">
                                <div className="flex items-center gap-3 text-slate-500">
                                    <Mail className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
                                    <Phone className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
                                    <span className="text-[11px] font-medium text-slate-500 truncate max-w-[120px]">{customer.contact}</span>
                                </div>
                            </td>
                            <td className="px-6 py-5 text-right">
                                <button className="text-[10px] font-bold text-blue-400 uppercase tracking-widest hover:text-white transition-colors">Details →</button>
                            </td>
                        </>
                    )}
                />
            </div>
        </DashboardLayout>
    );
};

export default Customers;
