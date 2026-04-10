import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import { CreditCard, Plus, Trash2, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import api from '../../services/api';

const Payments = () => {
    const [paymentMethods, setPaymentMethods] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPaymentsData = async () => {
        try {
            const [methodsRes, transRes] = await Promise.all([
                api.get('payments/payment-methods/'),
                api.get('payments/transactions/')
            ]);
            setPaymentMethods(methodsRes.data);
            setTransactions(transRes.data);
        } catch (err) {
            console.error("Error fetching payment data:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPaymentsData();
    }, []);

    const [showAddModal, setShowAddModal] = useState(false);
    const [newCard, setNewCard] = useState({ provider: 'Visa', last4: '', expiry_month: '', expiry_year: '' });

    const handleAddCard = async (e) => {
        e.preventDefault();
        try {
            await api.post('payments/payment-methods/', {
                provider: newCard.provider,
                last4: newCard.last4,
                expiry_date: `${newCard.expiry_month}/${newCard.expiry_year}`
            });
            fetchPaymentsData();
            setShowAddModal(false);
            setNewCard({ provider: 'Visa', last4: '', expiry_month: '', expiry_year: '' });
        } catch (err) {
            console.error("Failed to add card:", err);
            alert("Error adding payment method. Please try again.");
        }
    };

    const inputCls = "w-full px-4 py-2.5 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 focus:outline-none placeholder:text-slate-600 transition-colors";
    const labelCls = "block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5";

    return (
        <DashboardLayout title="Payments">
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Payment Methods</h2>
                        <p className="text-slate-400 text-sm mt-1">Manage your cards and billing information</p>
                    </div>
                    <button 
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Method</span>
                    </button>
                </div>

                {/* Payment Methods Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {paymentMethods.map((method) => (
                        <div key={method.id} className="bg-slate-800/40 border border-slate-700/30 p-6 rounded-2xl relative overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
                            <div className="flex justify-between items-start mb-8">
                                <div className="p-3 bg-slate-900 rounded-xl border border-slate-700">
                                    <CreditCard className="w-6 h-6 text-blue-400" />
                                </div>
                                {method.is_default && (
                                    <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-bold rounded-full border border-blue-500/20 uppercase tracking-wider">Default</span>
                                )}
                            </div>
                            <div className="space-y-1">
                                <p className="text-white font-bold text-lg">•••• •••• •••• {method.last4}</p>
                                <div className="flex justify-between items-center text-slate-400 text-xs mt-4">
                                    <span>{method.provider}</span>
                                    <span>Expires {method.expiry_date}</span>
                                </div>
                            </div>
                            <button className="absolute top-6 right-6 p-2 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Transaction History */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-white">Transaction History</h3>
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
                                {loading ? (
                                    <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-500">Loading history...</td></tr>
                                ) : transactions.length === 0 ? (
                                    <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-500 text-xs font-medium italic">No transactions found</td></tr>
                                ) : transactions.map((tx) => (
                                    <tr key={tx.id} className="hover:bg-slate-700/20 transition-colors group">
                                        <td className="px-6 py-4 text-sm font-bold text-white group-hover:text-blue-400 transition-colors">TXN-{tx.id}</td>
                                        <td className="px-6 py-4 text-sm text-slate-300">{tx.invoice_id}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-slate-200">${Number(tx.amount).toLocaleString()}</td>
                                        <td className="px-6 py-4">
                                            <span className="flex items-center gap-1.5 text-green-400 text-xs font-bold uppercase tracking-wider">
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
            </div>

            {/* Add Card Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
                    <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white">Add Payment Method</h3>
                            <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white"><Plus className="w-6 h-6 rotate-45" /></button>
                        </div>
                        <form onSubmit={handleAddCard} className="space-y-4">
                            <div>
                                <label className={labelCls}>Provider</label>
                                <select 
                                    className={inputCls}
                                    value={newCard.provider}
                                    onChange={(e) => setNewCard({...newCard, provider: e.target.value})}
                                >
                                    <option>Visa</option>
                                    <option>Mastercard</option>
                                    <option>American Express</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelCls}>Card Number (Last 4 Digits)</label>
                                <input 
                                    type="text" 
                                    maxLength="4"
                                    placeholder="e.g. 4242"
                                    className={inputCls}
                                    value={newCard.last4}
                                    onChange={(e) => setNewCard({...newCard, last4: e.target.value})}
                                    required 
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className={labelCls}>Expiry Month</label>
                                    <input 
                                        type="text" 
                                        placeholder="MM"
                                        maxLength="2"
                                        className={inputCls}
                                        value={newCard.expiry_month}
                                        onChange={(e) => setNewCard({...newCard, expiry_month: e.target.value})}
                                        required 
                                    />
                                </div>
                                <div>
                                    <label className={labelCls}>Expiry Year</label>
                                    <input 
                                        type="text" 
                                        placeholder="YYYY"
                                        maxLength="4"
                                        className={inputCls}
                                        value={newCard.expiry_year}
                                        onChange={(e) => setNewCard({...newCard, expiry_year: e.target.value})}
                                        required 
                                    />
                                </div>
                            </div>
                            <div className="pt-4">
                                <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95">Save Payment Method</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
};

export default Payments;
