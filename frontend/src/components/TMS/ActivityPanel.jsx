import React from 'react';
import { Circle, Package, CheckCircle2, UserCheck } from 'lucide-react';

const activities = [
    { id: 1, type: 'CREATE', message: 'Shipment #ORD-7892 created', time: '2 mins ago', icon: Package, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 2, type: 'ASSIGN', message: 'Driver assigned to Shipment #ORD-7890', time: '1 hour ago', icon: UserCheck, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 3, type: 'DELIVER', message: 'Shipment #ORD-7888 delivered', time: '4 hours ago', icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
    { id: 4, type: 'COMMENT', message: 'New note added to Shipment #ORD-7892', time: '5 hours ago', icon: Circle, color: 'text-slate-400', bg: 'bg-slate-50' },
];

const ActivityPanel = () => {
    return (
        <div className="space-y-6">
            {activities.map((activity) => (
                <div key={activity.id} className="flex space-x-4">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg ${activity.bg} flex items-center justify-center`}>
                        <activity.icon className={`w-4 h-4 ${activity.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-900 font-medium truncate">
                            {activity.message}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                            {activity.time}
                        </p>
                    </div>
                </div>
            ))}
            <button className="w-full py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200">
                View all activity
            </button>
        </div>
    );
};

export default ActivityPanel;
