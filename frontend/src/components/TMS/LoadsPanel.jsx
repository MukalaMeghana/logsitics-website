import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';

const loads = [
    { id: 1, origin: 'Hyderabad, TS', destination: 'Bangalore, KA', weight: '2,500 kg', status: 'Scheduled' },
    { id: 2, origin: 'Chennai, TN', destination: 'Mumbai, MH', weight: '5,000 kg', status: 'Pending' },
    { id: 3, origin: 'Delhi, DL', destination: 'Jaipur, RJ', weight: '1,200 kg', status: 'Scheduled' },
];

const LoadsPanel = () => {
    return (
        <div className="space-y-4">
            {loads.map((load) => (
                <div key={load.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors group cursor-pointer">
                    <div className="flex items-center justify-between mb-3">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${load.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                            }`}>
                            {load.status}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">{load.weight}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                        <div className="flex-1 overflow-hidden">
                            <div className="flex items-center text-slate-900 font-medium">
                                <MapPin className="w-3 h-3 mr-1 text-slate-400" />
                                <span className="truncate">{load.origin}</span>
                            </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-900 transition-colors" />
                        <div className="flex-1 overflow-hidden">
                            <div className="flex items-center text-slate-900 font-medium">
                                <MapPin className="w-3 h-3 mr-1 text-slate-400" />
                                <span className="truncate">{load.destination}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            <button className="w-full py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200">
                Browse loads
            </button>
        </div>
    );
};

export default LoadsPanel;
