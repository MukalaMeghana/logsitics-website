import React from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import TMSTable from '../../components/TMS/TMSTable';
import { UserPlus, Star, Phone, Truck } from 'lucide-react';

const drivers = [
    { name: 'Raj Kumar', vehicle: 'MH-12-AB-1234', rating: '4.8', phone: '+91 98765 43210', status: 'On Duty' },
    { name: 'Suresh Raina', vehicle: 'KA-01-PQ-5678', rating: '4.5', phone: '+91 87654 32109', status: 'Available' },
    { name: 'Amit Singh', vehicle: 'TN-05-XY-9012', rating: '4.9', phone: '+91 76543 21098', status: 'On Leave' },
    { name: 'Vijay Kumar', vehicle: 'DL-01-MN-3456', rating: '4.7', phone: '+91 65432 10987', status: 'On Duty' },
];

const DriversPage = () => {
    return (
        <DashboardLayout title="Drivers">
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900">Driver Management</h2>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-shadow shadow-lg shadow-slate-200">
                        <UserPlus className="w-4 h-4" />
                        <span>Add Driver</span>
                    </button>
                </div>

                <TMSTable
                    headers={['Driver Name', 'Assigned Vehicle', 'Rating', 'Contact', 'Status', '']}
                    data={drivers}
                    renderRow={(driver) => (
                        <>
                            <td className="px-6 py-4 font-bold text-slate-900">{driver.name}</td>
                            <td className="px-6 py-4">
                                <div className="flex items-center text-sm text-slate-600">
                                    <Truck className="w-4 h-4 mr-2 text-slate-400" />
                                    {driver.vehicle}
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center text-amber-500">
                                    <Star className="w-3.5 h-3.5 fill-current mr-1" />
                                    <span className="text-sm font-bold">{driver.rating}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500">
                                <div className="flex items-center">
                                    <Phone className="w-3.5 h-3.5 mr-2" />
                                    {driver.phone}
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${driver.status === 'On Duty' ? 'bg-blue-50 text-blue-700' :
                                        driver.status === 'Available' ? 'bg-green-50 text-green-700' :
                                            'bg-slate-100 text-slate-500'
                                    }`}>
                                    {driver.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors">View Profile</button>
                            </td>
                        </>
                    )}
                />
            </div>
        </DashboardLayout>
    );
};

export default DriversPage;
