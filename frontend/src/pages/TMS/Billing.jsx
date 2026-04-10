import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import TMSTable from '../../components/TMS/TMSTable';
import api from '../../services/api';
import { 
    FileText, 
    CreditCard, 
    Plus, 
    CheckCircle, 
    ArrowRight, 
    ShieldCheck, 
    Download, 
    Filter, 
    MoreHorizontal, 
    X,
    TrendingUp,
    Clock,
    Trash2,
    AlertCircle
} from 'lucide-react';

// ─── Sub-components from former pages ─────────────────────────────────────────

const CheckoutModal = ({ invoice, onClose, onPaid }) => {
    const [step, setStep] = useState(1); // 1: Select Method, 2: Process, 3: Success
    const paymentMethods = [
        { id: 1, provider: 'Visa', last4: '4242' },
        { id: 2, provider: 'Mastercard', last4: '8812' },
    ];

    const handlePay = async () => {
        setStep(2);
        try {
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

// ─── Main Billing Component ───────────────────────────────────────────────────

const Billing = () => {
    const [activeTab, setActiveTab] = useState('invoices'); // 'invoices' or 'payments'
    
    // Invoices State
    const [invoices, setInvoices] = useState([
        { id: 'INV-1001', customer: 'Global Motors', amount: '$4,280.00', status: 'Paid', date: 'Oct 24, 2023', dueDate: 'Nov 24, 2023' },
        { id: 'INV-1002', customer: 'TechCorp Ltd', amount: '$2,150.00', status: 'Pending', date: 'Oct 23, 2023', dueDate: 'Nov 23, 2023' },
        { id: 'INV-1003', customer: 'QuickFlow Systems', amount: '$1,890.00', status: 'Overdue', date: 'Oct 15, 2023', dueDate: 'Nov 15, 2023' },
        { id: 'INV-1004', customer: 'Apex Logistics', amount: '$3,400.00', status: 'Paid', date: 'Oct 20, 2023', dueDate: 'Nov 20, 2023' },
    ]);
    const [showInvoiceModal, setShowInvoiceModal] = useState(false);
    const [payInvoice, setPayInvoice] = useState(null);
    const [statusFilter, setStatusFilter] = useState('All Statuses');
    const [search, setSearch] = useState('');

    // Payments State
    const [paymentMethods, setPaymentMethods] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [loadingPayments, setLoadingPayments] = useState(true);
    const [showAddCardModal, setShowAddCardModal] = useState(false);
    const [newCard, setNewCard] = useState({ provider: 'Visa', last4: '', expiry_month: '', expiry_year: '' });

    // Stats State (Sync with real dashboard)
    const [stats, setStats] = useState({ revenue: 0, pending: 0, overdue: 4150 });

    const fetchPaymentsData = async () => {
        try {
            const [methodsRes, transRes] = await Promise.all([
                api.get('payments/payment-methods/'),
                api.get('payments/transactions/')
            ]);
            setPaymentMethods(methodsRes.data);
            setTransactions(transRes.data);
            
            // Calculate real stats from transactions
            const totalRevenue = transRes.data
                .filter(t => t.status === 'COMPLETED')
                .reduce((sum, t) => sum + parseFloat(t.amount), 0);
            
            const pendingCount = invoices.filter(i => i.status === 'Pending').length;
            
            setStats(prev => ({ ...prev, revenue: totalRevenue, pending: pendingCount }));
        } catch (err) {
            console.error("Error fetching payment data:", err);
        } finally {
            setLoadingPayments(false);
        }
    };

    useEffect(() => {
        fetchPaymentsData();
        const interval = setInterval(fetchPaymentsData, 5000); // 5s refresh
        return () => clearInterval(interval);
    }, [invoices]);

    const handleInvoicePaid = (id) => {
        setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status: 'Paid' } : inv));
        // Small delay to let the modal finish its success animation before we refresh stats
        setTimeout(fetchPaymentsData, 1000);
    };

    const handleAddInvoice = (form) => {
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

    const handleAddCard = async (e) => {
        e.preventDefault();
        try {
            await api.post('payments/payment-methods/', {
                provider: newCard.provider,
                last4: newCard.last4,
                expiry_date: `${newCard.expiry_month}/${newCard.expiry_year}`
            });
            fetchPaymentsData();
            setShowAddCardModal(false);
            setNewCard({ provider: 'Visa', last4: '', expiry_month: '', expiry_year: '' });
        } catch (err) {
            console.error("Failed to add card:", err);
            alert("Error adding payment method.");
        }
    };

    const filteredInvoices = invoices.filter(inv => {
        const matchStatus = statusFilter === 'All Statuses' || inv.status === statusFilter;
        const matchSearch = inv.id.toLowerCase().includes(search.toLowerCase()) ||
            inv.customer.toLowerCase().includes(search.toLowerCase());
        return matchStatus && matchSearch;
    });

    const inputCls = "w-full px-4 py-2 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:ring-1 focus:ring-blue-500/50 outline-none";
    const labelCls = "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1";

    return (
        <DashboardLayout title="Billing">
            {showInvoiceModal && <CreateInvoiceModal onClose={() => setShowInvoiceModal(false)} onSave={handleAddInvoice} />}
            {payInvoice && <CheckoutModal invoice={payInvoice} onClose={() => setPayInvoice(null)} onPaid={handleInvoicePaid} />}
            
            <div className="space-y-8">
                {/* Header Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-800/40 border border-slate-700/30 p-6 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-5 -mr-8 -mt-8 rounded-full blur-2xl transition-opacity group-hover:opacity-10"></div>
                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                             <TrendingUp className="w-3 h-3 text-blue-400" /> Total Revenue
                        </p>
                        <h3 className="text-3xl font-bold text-white">${stats.revenue.toLocaleString()}</h3>
                    </div>
                    <div className="bg-slate-800/40 border border-slate-700/30 p-6 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-600 opacity-5 -mr-8 -mt-8 rounded-full blur-2xl transition-opacity group-hover:opacity-10"></div>
                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                             <Clock className="w-3 h-3 text-amber-400" /> Pending Invoices
                        </p>
                        <h3 className="text-3xl font-bold text-white">{stats.pending}</h3>
                    </div>
                    <div className="bg-slate-800/40 border border-slate-700/30 p-6 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-red-500 to-rose-600 opacity-5 -mr-8 -mt-8 rounded-full blur-2xl transition-opacity group-hover:opacity-10"></div>
                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                             <AlertCircle className="w-3 h-3 text-red-400" /> Overdue Amount
                        </p>
                        <h3 className="text-3xl font-bold text-white">$4,150</h3>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-1 bg-slate-900/50 p-1 rounded-2xl w-fit border border-slate-800">
                    <button 
                        onClick={() => setActiveTab('invoices')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'invoices' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                        Invoices
                    </button>
                    <button 
                        onClick={() => setActiveTab('payments')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'payments' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                        Payment Methods
                    </button>
                    <button 
                        onClick={() => setActiveTab('history')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'history' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                        Transaction History
                    </button>
                </div>

                {/* Tab Content */}
                <div className="space-y-6">
                    {activeTab === 'invoices' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-bold text-white">Manage Invoices</h3>
                                <button onClick={() => setShowInvoiceModal(true)} className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95">
                                    <Plus className="w-4 h-4" /> Create Invoice
                                </button>
                            </div>
                            
                            <TMSTable
                                headers={['Invoice ID', 'Customer', 'Amount', 'Status', 'Date', 'Due Date', '']}
                                data={filteredInvoices}
                                renderRow={(invoice) => (
                                    <>
                                        <td className="px-6 py-5 text-sm font-bold text-white tracking-tight">{invoice.id}</td>
                                        <td className="px-6 py-5 text-sm text-slate-300">{invoice.customer}</td>
                                        <td className="px-6 py-5 text-sm font-bold text-slate-200">{invoice.amount}</td>
                                        <td className="px-6 py-5">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${invoice.status === 'Paid' ? 'bg-green-500/10 text-green-500' : invoice.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' : 'bg-red-500/10 text-red-500'}`}>
                                                {invoice.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-slate-500">{invoice.date}</td>
                                        <td className="px-6 py-5 text-sm text-slate-500">{invoice.dueDate}</td>
                                        <td className="px-6 py-5 text-right">
                                            {invoice.status !== 'Paid' && (
                                                <button onClick={() => setPayInvoice(invoice)} className="px-4 py-1.5 bg-blue-600/10 text-blue-400 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold transition-all inline-flex items-center gap-2">
                                                    <CreditCard className="w-3.5 h-3.5" /> Pay Now
                                                </button>
                                            )}
                                        </td>
                                    </>
                                )}
                            />
                        </div>
                    )}

                    {activeTab === 'payments' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-bold text-white">Payment Methods</h3>
                                <button onClick={() => setShowAddCardModal(true)} className="flex items-center gap-2 px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-bold border border-slate-700 shadow-xl transition-all active:scale-95">
                                    <Plus className="w-4 h-4" /> Add Card
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {paymentMethods.map((method) => (
                                    <div key={method.id} className="bg-slate-800/40 border border-slate-700/30 p-6 rounded-2xl relative group hover:border-blue-500/30 transition-all">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                                                <CreditCard className="w-5 h-5 text-blue-400" />
                                            </div>
                                            {method.is_default && <span className="text-[10px] font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full border border-blue-400/20">DEFAULT</span>}
                                        </div>
                                        <p className="text-white font-bold tracking-widest text-lg mb-4 underline decoration-slate-700 underline-offset-8">•••• •••• •••• {method.last4}</p>
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Provider</p>
                                                <p className="text-sm font-medium text-slate-300">{method.provider}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Expires</p>
                                                <p className="text-sm font-medium text-slate-300">{method.expiry_date}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'history' && (
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-white">Transaction History</h3>
                            <div className="bg-slate-800/40 border border-slate-700/30 rounded-2xl overflow-hidden backdrop-blur-sm">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-900/50 border-b border-slate-700/50">
                                        <tr>
                                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Transaction ID</th>
                                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Invoice</th>
                                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Amount</th>
                                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-700/30">
                                        {loadingPayments ? (
                                            <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-500">Retrieving transactions...</td></tr>
                                        ) : transactions.length === 0 ? (
                                            <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-500 italic text-sm">No transaction history found</td></tr>
                                        ) : transactions.map((tx) => (
                                            <tr key={tx.id} className="hover:bg-slate-800/30 transition-colors">
                                                <td className="px-6 py-4 text-sm font-bold text-white">TXN-{tx.id}</td>
                                                <td className="px-6 py-4 text-sm text-slate-400">{tx.invoice_id}</td>
                                                <td className="px-6 py-4 text-sm font-bold text-slate-200">${Number(tx.amount).toLocaleString()}</td>
                                                <td className="px-6 py-4">
                                                    <span className="flex items-center gap-1.5 text-green-400 text-[10px] font-bold uppercase">
                                                        <CheckCircle className="w-3.5 h-3.5" /> {tx.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-slate-500">{new Date(tx.created_at).toLocaleDateString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Modals */}
            {showAddCardModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setShowAddCardModal(false)} />
                    <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl p-8">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-bold text-white tracking-tight">Add New Card</h3>
                            <button onClick={() => setShowAddCardModal(false)} className="p-2 text-slate-500 hover:text-white bg-slate-800/50 rounded-xl transition-all">
                                <Plus className="w-5 h-5 rotate-45" />
                            </button>
                        </div>
                        <form onSubmit={handleAddCard} className="space-y-5">
                            <div>
                                <label className={labelCls}>Provider</label>
                                <select className={inputCls} value={newCard.provider} onChange={(e) => setNewCard({...newCard, provider: e.target.value})}>
                                    <option>Visa</option>
                                    <option>Mastercard</option>
                                    <option>Amex</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelCls}>Card Number (Last 4)</label>
                                <input type="text" maxLength="4" placeholder="e.g. 4242" className={inputCls} value={newCard.last4} onChange={(e) => setNewCard({...newCard, last4: e.target.value})} required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className={labelCls}>Mth</label>
                                    <input type="text" placeholder="MM" maxLength="2" className={inputCls} value={newCard.expiry_month} onChange={(e) => setNewCard({...newCard, expiry_month: e.target.value})} required />
                                </div>
                                <div>
                                    <label className={labelCls}>Year</label>
                                    <input type="text" placeholder="YYYY" maxLength="4" className={inputCls} value={newCard.expiry_year} onChange={(e) => setNewCard({...newCard, expiry_year: e.target.value})} required />
                                </div>
                            </div>
                            <button type="submit" className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-600/30 transition-all active:scale-[0.98] mt-4">
                                Link Secure Payment Method
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
};

export default Billing;
