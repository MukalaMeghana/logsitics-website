import React, { useState } from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import TMSTable from '../../components/TMS/TMSTable';
import { FileText, Download, Filter, MoreHorizontal, X, CheckCircle, CreditCard, ArrowRight, ShieldCheck } from 'lucide-react';
import api from '../../services/api';

// ─── Checkout Modal ──────────────────────────────────────────────────────────
const CheckoutModal = ({ invoice, onClose, onPaid }) => {
    const [step, setStep] = useState(1); // 1: Select Method, 2: Process, 3: Success
    const paymentMethods = [
        { id: 1, provider: 'Visa', last4: '4242' },
        { id: 2, provider: 'Mastercard', last4: '8812' },
    ];

    const handlePay = async () => {
        setStep(2);
        try {
            // Call real backend API to process payment
            await api.post('payments/transactions/process_payment/', {
                invoice_id: invoice.id,
                amount: parseFloat(invoice.amount.replace(/[^0-9.-]+/g, "")),
                currency: 'USD',
                payment_method_id: 1 // Default mock card
            });
            
            setStep(3);
            setTimeout(() => {
                onPaid(invoice.id);
                onClose();
            }, 1000);
        } catch (err) {
            console.error("Payment processing failed:", err);
            setStep(1);
            alert("Payment failed: " + (err.response?.data?.error || "Unknown error"));
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl overflow-hidden">
                <div className="p-8">
                    {step === 1 && (
                        <div className="space-y-6">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <ShieldCheck className="w-8 h-8 text-blue-500" />
                                </div>
                                <h3 className="text-xl font-bold text-white">Secure Checkout</h3>
                                <p className="text-slate-400 text-sm">Paying invoice <span className="text-blue-400 font-bold">{invoice.id}</span></p>
                            </div>

                            <div className="bg-slate-800/40 rounded-2xl p-4 border border-slate-700/30">
                                <div className="flex justify-between items-center text-sm underline decoration-slate-700 underline-offset-8">
                                    <span className="text-slate-400">Total Amount</span>
                                    <span className="text-white font-bold text-lg">{invoice.amount}</span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Select Payment Method</p>
                                {paymentMethods.map(m => (
                                    <button 
                                        key={m.id} 
                                        onClick={handlePay}
                                        className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-800 border border-slate-700/50 rounded-xl transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <CreditCard className="w-5 h-5 text-slate-500 group-hover:text-blue-400" />
                                            <span className="text-sm font-medium text-slate-300 group-hover:text-white">{m.provider} •••• {m.last4}</span>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="py-12 text-center space-y-6">
                            <div className="w-16 h-16 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                            <div>
                                <h3 className="text-lg font-bold text-white">Processing Payment</h3>
                                <p className="text-slate-400 text-sm">Please do not close this window...</p>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="py-12 text-center space-y-6">
                            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto animate-bounce">
                                <CheckCircle className="w-8 h-8 text-green-500" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">Payment Successful!</h3>
                                <p className="text-slate-400 text-sm">Invoice {invoice.id} has been marked as paid.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};


const initInvoices = [
    { id: 'INV-1001', customer: 'Global Motors', amount: '$4,280.00', status: 'Paid', date: 'Oct 24, 2023', dueDate: 'Nov 24, 2023' },
    { id: 'INV-1002', customer: 'TechCorp Ltd', amount: '$2,150.00', status: 'Pending', date: 'Oct 23, 2023', dueDate: 'Nov 23, 2023' },
    { id: 'INV-1003', customer: 'QuickFlow Systems', amount: '$1,890.00', status: 'Overdue', date: 'Oct 15, 2023', dueDate: 'Nov 15, 2023' },
    { id: 'INV-1004', customer: 'Apex Logistics', amount: '$3,400.00', status: 'Paid', date: 'Oct 20, 2023', dueDate: 'Nov 20, 2023' },
];

const exportCSV = (data) => {
    const headers = ['Invoice ID', 'Customer', 'Amount', 'Status', 'Date', 'Due Date'];
    const rows = data.map(i => [i.id, i.customer, i.amount, i.status, i.date, i.dueDate]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoices_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
};

const CreateInvoiceModal = ({ onClose, onSave }) => {
    const [form, setForm] = useState({ customer: '', amount: '', status: 'Pending', dueDate: '' });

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
                        <h2 className="text-lg font-bold text-white">Create Invoice</h2>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className={labelCls}>Customer Name</label>
                        <input value={form.customer} onChange={e => setForm({ ...form, customer: e.target.value })} placeholder="e.g. Acme Corp" className={inputCls} required />
                    </div>
                    <div>
                        <label className={labelCls}>Amount</label>
                        <input type="number" step="0.01" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="e.g. 1500.00" className={inputCls} required />
                    </div>
                    <div>
                        <label className={labelCls}>Due Date</label>
                        <input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} className={inputCls} required />
                    </div>
                    <div className="flex justify-end pt-4 gap-3">
                        <button type="button" onClick={onClose} className="px-5 py-2.5 text-slate-400 hover:text-white rounded-xl text-sm font-medium transition-all">Cancel</button>
                        <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95">
                            <CheckCircle className="w-4 h-4" /> Create Invoice
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const Invoices = () => {
    const [invoices, setInvoices] = useState(initInvoices);
    const [showModal, setShowModal] = useState(false);
    const [payInvoice, setPayInvoice] = useState(null);
    const [statusFilter, setStatusFilter] = useState('All Statuses');
    const [search, setSearch] = useState('');

    const handlePaid = (id) => {
        setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status: 'Paid' } : inv));
    };

    const handleAdd = (form) => {
        const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
        const due = new Date(form.dueDate).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
        const formattedAmount = `$${Number(form.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

        setInvoices([{
            id: `INV-${1005 + invoices.length}`,
            customer: form.customer,
            amount: formattedAmount,
            status: 'Pending',
            date: today,
            dueDate: due
        }, ...invoices]);
    };

    const filtered = invoices.filter(inv => {
        const matchStatus = statusFilter === 'All Statuses' || inv.status === statusFilter;
        const matchSearch = inv.id.toLowerCase().includes(search.toLowerCase()) ||
            inv.customer.toLowerCase().includes(search.toLowerCase());
        return matchStatus && matchSearch;
    });

    return (
        <DashboardLayout title="Invoices">
            {showModal && <CreateInvoiceModal onClose={() => setShowModal(false)} onSave={handleAdd} />}
            {payInvoice && <CheckoutModal invoice={payInvoice} onClose={() => setPayInvoice(null)} onPaid={handlePaid} />}
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Financial Overview</h2>
                        <p className="text-slate-400 text-sm mt-1">Manage and track your customer invoices</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={() => exportCSV(filtered)} className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 text-slate-300 hover:text-white rounded-xl text-sm font-medium transition-all duration-300 active:scale-95">
                            <Download className="w-4 h-4" />
                            <span>Export Data</span>
                        </button>
                        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all duration-300 active:scale-95">
                            <FileText className="w-4 h-4" />
                            <span>Create Invoice</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: 'Total Revenue', value: '$84,200', change: '+12.5%', color: 'from-blue-500 to-indigo-600' },
                        { label: 'Pending Invoices', value: invoices.filter(i => i.status === 'Pending').length.toString(), change: '-2', color: 'from-amber-500 to-orange-600' },
                        { label: 'Overdue Amount', value: '$4,150', change: '+5%', color: 'from-red-500 to-rose-600' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-slate-800/40 border border-slate-700/30 p-6 rounded-2xl relative overflow-hidden group hover:border-slate-600/50 transition-all duration-300">
                            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-5 -mr-8 -mt-8 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`}></div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">{stat.label}</p>
                            <div className="flex items-end justify-between">
                                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                    {stat.change}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-between bg-slate-800/40 p-5 rounded-2xl border border-slate-700/30 backdrop-blur-sm">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="pl-10 pr-8 py-2.5 bg-slate-900/50 border border-slate-700/50 text-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 appearance-none cursor-pointer hover:border-slate-600 transition-colors">
                                <option>All Statuses</option>
                                <option>Paid</option>
                                <option>Pending</option>
                                <option>Overdue</option>
                            </select>
                        </div>
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search invoices..."
                            className="px-5 py-2.5 bg-slate-900/50 border border-slate-700/50 text-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-80 placeholder:text-slate-600 hover:border-slate-600 transition-colors"
                        />
                    </div>
                </div>

                <TMSTable
                    headers={['Invoice ID', 'Customer', 'Amount', 'Status', 'Date', 'Due Date', '']}
                    data={filtered}
                    renderRow={(invoice) => (
                        <>
                            <td className="px-6 py-5 text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{invoice.id}</td>
                            <td className="px-6 py-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-slate-700/50 flex items-center justify-center text-xs font-bold text-slate-300">
                                        {invoice.customer[0]}
                                    </div>
                                    <span className="text-sm text-slate-300 font-medium">{invoice.customer}</span>
                                </div>
                            </td>
                            <td className="px-6 py-5 text-sm font-bold text-slate-200">{invoice.amount}</td>
                            <td className="px-6 py-5">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${invoice.status === 'Paid' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                                    invoice.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                                        'bg-red-500/10 text-red-500 border border-red-500/20'
                                    }`}>
                                    {invoice.status}
                                </span>
                            </td>
                            <td className="px-6 py-5 text-sm text-slate-500">{invoice.date}</td>
                            <td className="px-6 py-5 text-sm text-slate-500">{invoice.dueDate}</td>
                            <td className="px-6 py-5 text-right">
                                {invoice.status !== 'Paid' ? (
                                    <button 
                                        onClick={() => setPayInvoice(invoice)}
                                        className="px-4 py-1.5 bg-blue-600/10 text-blue-400 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold transition-all flex items-center gap-2 ml-auto"
                                    >
                                        <CreditCard className="w-3.5 h-3.5" /> Pay Now
                                    </button>
                                ) : (
                                    <button className="p-2 text-slate-500 hover:text-white hover:bg-slate-700/50 rounded-lg transition-all">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                )}
                            </td>
                        </>
                    )}
                />
            </div>
        </DashboardLayout>
    );
};

export default Invoices;
