import React from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import { Map as MapIcon, Navigation, Truck, Activity, Shield, Zap } from 'lucide-react';


const activeLoads = [
    { id: 'SHP-9928', vehicle: 'MH-12-QE-4592', driver: 'Rahul Sharma', location: 'Navi Mumbai', eta: '45 mins', temp: '4.2°C', health: 'Optimal', coords: { x: '50%', y: '40%' }, velocity: '68 km/h', heading: 'NE' },
    { id: 'SHP-9927', vehicle: 'KA-01-MG-8821', driver: 'Suresh Kumar', location: 'Hosur Road', eta: '1.2h', temp: '21.0°C', health: 'Critical', coords: { x: '30%', y: '60%' }, velocity: '0 km/h', heading: 'N' },
    { id: 'SHP-9926', vehicle: 'DL-04-AA-1029', driver: 'Amit Singh', location: 'Wazirpur', eta: '20 mins', temp: '18.5°C', health: 'Optimal', coords: { x: '70%', y: '30%' }, velocity: '82 km/h', heading: 'SE' },
];

const Tracking = () => {
    const [selectedLoad, setSelectedLoad] = React.useState(activeLoads[0]);
    return (
        <DashboardLayout title="Live Tracking">
            <div className="space-y-6 max-h-[calc(100vh-160px)] flex flex-col">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Fleet Monitoring</h2>
                        <p className="text-slate-400 text-sm mt-1">Real-time GPS tracking and sensor data</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-[10px] font-bold text-green-500 uppercase tracking-wider">Live System Healthy</span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
                    {/* Map Simulation Area */}
                    <div className="col-span-12 lg:col-span-8 bg-slate-800/40 rounded-3xl border border-slate-700/30 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/73.8567,18.5204,11,0/1200x800?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTAwMHozN282YXp3mg==')] bg-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/20"></div>

                        {/* Map Markers */}
                        {activeLoads.map((load) => (
                            <div
                                key={load.id}
                                className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 cursor-pointer z-10 ${selectedLoad.id === load.id ? 'scale-125 z-20' : 'hover:scale-110 opacity-70 hover:opacity-100'
                                    }`}
                                style={{ left: load.coords.x, top: load.coords.y }}
                                onClick={() => setSelectedLoad(load)}
                            >
                                <div className={`p-2 rounded-full shadow-2xl ring-4 ${load.health === 'Critical'
                                        ? 'bg-red-600 shadow-red-600/50 ring-red-600/20'
                                        : 'bg-blue-600 shadow-blue-600/50 ring-blue-600/20'
                                    }`}>
                                    <Truck className="w-5 h-5 text-white" />
                                </div>
                                {selectedLoad.id === load.id && (
                                    <div className="absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 border border-slate-700/50 text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-xl">
                                        {load.vehicle}
                                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 border-t border-l border-slate-700/50 rotate-45"></div>
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Map Controls */}
                        <div className="absolute bottom-6 left-6 flex flex-col gap-2 z-30">
                            <button className="p-3 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 text-white rounded-xl shadow-xl hover:bg-slate-800 transition-all">
                                <Zap className="w-5 h-5" />
                            </button>
                            <button className="p-3 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 text-white rounded-xl shadow-xl hover:bg-slate-800 transition-all">
                                <Shield className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="absolute top-6 right-6 p-4 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-2xl shadow-xl text-white z-30 min-w-[200px]">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Selected Vehicle</p>
                            <h4 className="font-bold text-lg">{selectedLoad.vehicle}</h4>
                            <p className={`text-xs mt-0.5 ${selectedLoad.health === 'Critical' ? 'text-red-400' : 'text-blue-400'}`}>
                                Velocity: {selectedLoad.velocity} • Heading: {selectedLoad.heading}
                            </p>
                        </div>
                    </div>

                    {/* Active Loads Panel */}
                    <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">Active Shipments ({activeLoads.length})</h3>
                        {activeLoads.map((load, i) => (
                            <div
                                key={load.id}
                                onClick={() => setSelectedLoad(load)}
                                className={`bg-slate-800/40 border p-5 rounded-2xl transition-all duration-300 group cursor-pointer ${selectedLoad.id === load.id
                                        ? 'border-blue-500/50 bg-slate-800/80 shadow-lg shadow-blue-900/20'
                                        : 'border-slate-700/30 hover:border-blue-500/30 hover:bg-slate-800/60'
                                    }`}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <p className="text-[10px] font-bold text-blue-400 uppercase mb-1">{load.id}</p>
                                        <h4 className="text-white font-bold">{load.vehicle}</h4>
                                    </div>
                                    <div className={`p-2 rounded-lg ${load.health === 'Optimal' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500 animate-pulse'}`}>
                                        <Activity className="w-4 h-4" />
                                    </div>
                                </div>
                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-500">Driver</span>
                                        <span className="text-slate-300 font-medium">{load.driver}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-500">Last Seen</span>
                                        <span className="text-slate-300 font-medium">{load.location}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-500">ETA</span>
                                        <span className="text-slate-300 font-bold text-blue-400">{load.eta}</span>
                                    </div>
                                </div>
                                <div className="pt-4 border-t border-slate-700/30 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Temp</span>
                                        <span className="text-xs font-bold text-slate-200">{load.temp}</span>
                                    </div>
                                    <button className="text-[10px] font-bold text-blue-400 uppercase tracking-widest group-hover:text-white transition-colors">
                                        Telemetry Details →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Tracking;
