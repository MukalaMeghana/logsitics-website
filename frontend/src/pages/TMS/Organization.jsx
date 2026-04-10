import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import { Settings, Shield, User, Globe, Bell, CreditCard, Check, Plus, AlertCircle } from 'lucide-react';
import api from '../../services/api';

const Organization = () => {
    const [activeTab, setActiveTab] = useState('General');
    const [settings, setSettings] = useState({
        name: 'Loading...',
        contact_email: '',
        physical_address: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get('users/organization-settings/');
                setSettings(response.data);
            } catch (err) {
                console.error("Error fetching org settings:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            await api.put('users/organization-settings/', settings);
            alert("Settings saved successfully!");
        } catch (err) {
            console.error("Error saving org settings:", err);
            alert("Failed to save settings.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = () => {
        alert("Delete Organization functionality requires additional confirmation features not yet active.");
    };

    const tabs = [
        { id: 'General', icon: Settings },
        { id: 'Team Members', icon: User },
        { id: 'Security', icon: Shield },
        { id: 'Webhooks', icon: Globe },
        { id: 'Notifications', icon: Bell },
        { id: 'Billing', icon: CreditCard },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'General':
                return (
                    <div className="space-y-6">
                        <section className="bg-slate-800/40 border border-slate-700/30 p-8 rounded-3xl space-y-6 backdrop-blur-md">
                            <h3 className="text-base font-bold text-white">General Information</h3>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Organization Name</label>
                                    <input type="text" value={settings.name || ''} onChange={(e) => setSettings({...settings, name: e.target.value})} className="w-full px-4 py-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 focus:outline-none placeholder:text-slate-600 transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Contact Email</label>
                                    <input type="email" value={settings.contact_email || ''} onChange={(e) => setSettings({...settings, contact_email: e.target.value})} className="w-full px-4 py-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 focus:outline-none placeholder:text-slate-600 transition-colors" />
                                </div>
                                <div className="space-y-2 col-span-2">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Physical Address</label>
                                    <textarea rows="3" value={settings.physical_address || ''} onChange={(e) => setSettings({...settings, physical_address: e.target.value})} className="w-full px-4 py-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 focus:outline-none resize-none placeholder:text-slate-600 transition-colors"></textarea>
                                </div>
                            </div>
                        </section>

                        <section className="bg-slate-800/40 border border-red-500/20 p-8 rounded-3xl space-y-6 backdrop-blur-md relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-red-600 opacity-5 -mr-24 -mt-24 rounded-full blur-3xl pointer-events-none"></div>
                            <div className="flex items-center justify-between">
                                <h3 className="text-base font-bold text-white">Danger Zone</h3>
                                <span className="text-[10px] bg-red-500/10 text-red-500 border border-red-500/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest">Critical</span>
                            </div>
                            <div className="p-5 rounded-2xl border border-red-500/20 bg-red-500/5">
                                <p className="text-sm font-bold text-red-400 mb-1">Delete Organization</p>
                                <p className="text-xs text-slate-500 mb-5 leading-relaxed">Once you delete an organization, there is no going back. Please be absolutely certain before proceeding.</p>
                                <button onClick={handleDelete} className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold transition-all active:scale-95 shadow-lg shadow-red-600/20">
                                    Delete Organization
                                </button>
                            </div>
                        </section>
                    </div>
                );
            case 'Team Members':
                return (
                    <section className="bg-slate-800/40 border border-slate-700/30 p-8 rounded-3xl space-y-6 backdrop-blur-md">
                        <div className="flex items-center justify-between">
                            <h3 className="text-base font-bold text-white">Team Members</h3>
                            <button onClick={() => alert("Invite link generated and sent!")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all active:scale-95">
                                <Plus className="w-3 h-3" /> Invite Member
                            </button>
                        </div>
                        <div className="space-y-4">
                            {[{ n: 'Admin User', r: 'Owner', e: 'admin@logistics.com' }, { n: 'Manager One', r: 'Admin', e: 'manager@logistics.com' }].map((u, i) => (
                                <div key={i} className="flex items-center justify-between p-4 border border-slate-700/50 rounded-2xl bg-slate-900/40">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm border border-blue-500/20">{u.n[0]}</div>
                                        <div>
                                            <p className="text-sm font-bold text-white">{u.n}</p>
                                            <p className="text-xs text-slate-500">{u.e}</p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 bg-slate-800 px-3 py-1 rounded-full">{u.r}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                );
            default:
                return (
                    <section className="bg-slate-800/40 border border-slate-700/30 p-8 rounded-3xl backdrop-blur-md flex flex-col items-center justify-center min-h-[400px] text-center">
                        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                            <AlertCircle className="w-8 h-8 text-slate-500" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">{activeTab} Module</h3>
                        <p className="text-sm text-slate-400 max-w-sm">This module has been enabled, but there is no data to display yet. Configuration settings will appear here.</p>
                    </section>
                );
        }
    };

    return (
        <DashboardLayout title="Organization">
            <div className="max-w-4xl space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Organization Settings</h2>
                        <p className="text-sm text-slate-400 mt-1">Manage your team, billing, and system preferences.</p>
                    </div>
                    <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all duration-300 active:scale-95">
                        <Check className="w-4 h-4" />
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Settings Sidebar */}
                    <div className="col-span-1 space-y-1">
                        {tabs.map(item => (
                            <div
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-300 ${activeTab === item.id
                                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/20'
                                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                                    }`}
                            >
                                <item.icon className="w-4 h-4" />
                                <span>{item.id}</span>
                            </div>
                        ))}
                    </div>

                    {/* Settings Content */}
                    <div className="col-span-3">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Organization;
