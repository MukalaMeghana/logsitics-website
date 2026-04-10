import React, { useState, useEffect } from 'react';
import { Package, Plus, Search, Tag, Filter } from 'lucide-react';
import api from '../services/api';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('core/products/');
            setProducts(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">Products</h1>
                    <p className="text-slate-400 mt-1">Inventory catalog and specifications</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold transition-all">
                    <Plus size={20} />
                    Add Product
                </button>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-xl">
                <div className="p-6 border-b border-slate-700 flex items-center gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-12 pr-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button className="flex items-center gap-2 bg-slate-900 border border-slate-700 text-slate-400 px-4 py-2.5 rounded-xl hover:text-white transition-all">
                        <Filter size={18} />
                        Filter
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-y divide-slate-700">
                    {loading ? (
                        <p className="p-10 text-slate-500">Loading catalog...</p>
                    ) : products.map((p) => (
                        <div key={p.id} className="p-6 hover:bg-slate-700/20 transition-all cursor-pointer">
                            <div className="bg-slate-900/50 w-full aspect-square rounded-xl mb-4 flex items-center justify-center text-slate-600">
                                <Package size={48} />
                            </div>
                            <h3 className="text-lg font-bold text-white">{p.name}</h3>
                            <p className="text-xs text-blue-500 font-semibold mb-2">{p.sku}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-700">{p.category}</span>
                                <span className="text-sm font-bold text-slate-300">{p.weight} kg</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductManagement;
