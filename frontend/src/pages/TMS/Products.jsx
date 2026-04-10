import React from 'react';
import DashboardLayout from '../../components/TMS/DashboardLayout';
import TMSTable from '../../components/TMS/TMSTable';
import { Package, Plus, BarChart, AlertTriangle } from 'lucide-react';

const products = [
    { name: 'Industrial Motors', sku: 'SKU-001', stock: 1240, location: 'Mumbai Hub', status: 'In Stock' },
    { name: 'Steel Pipes', sku: 'SKU-002', stock: 500, location: 'Pune WH', status: 'Low Stock' },
    { name: 'Hydraulic Pumps', sku: 'SKU-003', stock: 15, location: 'Bangalore St', status: 'Out of Stock' },
    { name: 'Control Units', sku: 'SKU-004', stock: 850, location: 'Chennai Port', status: 'In Stock' },
];

const ProductsPage = () => {
    return (
        <DashboardLayout title="Inventory">
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900">Inventory Control</h2>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 shadow-lg shadow-slate-200">
                        <Plus className="w-4 h-4" />
                        <span>Add Product</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Total SKU Count</p>
                            <p className="text-2xl font-bold text-slate-900">2,604 Items</p>
                        </div>
                        <BarChart className="w-10 h-10 text-slate-200" />
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-slate-500 uppercase tracking-widest text-red-500">Stock Alerts</p>
                            <p className="text-2xl font-bold text-slate-900">8 Critical</p>
                        </div>
                        <AlertTriangle className="w-10 h-10 text-red-100" />
                    </div>
                </div>

                <TMSTable
                    headers={['Product Name', 'SKU', 'Current Stock', 'Primary Location', 'Status', '']}
                    data={products}
                    renderRow={(product) => (
                        <>
                            <td className="px-6 py-4">
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center">
                                        <Package className="w-4 h-4 text-slate-500" />
                                    </div>
                                    <span className="text-sm font-bold text-slate-900">{product.name}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm font-mono text-slate-500">{product.sku}</td>
                            <td className="px-6 py-4 text-sm font-bold text-slate-900">{product.stock}</td>
                            <td className="px-6 py-4 text-sm text-slate-600">{product.location}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${product.status === 'In Stock' ? 'bg-green-50 text-green-700' :
                                        product.status === 'Low Stock' ? 'bg-amber-50 text-amber-700' :
                                            'bg-red-50 text-red-700'
                                    }`}>
                                    {product.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-xs font-bold text-slate-400 hover:text-slate-900 uppercase tracking-widest">Inventory Log</button>
                            </td>
                        </>
                    )}
                />
            </div>
        </DashboardLayout>
    );
};

export default ProductsPage;
