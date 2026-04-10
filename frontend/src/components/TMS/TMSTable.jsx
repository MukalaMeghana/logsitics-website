import React from 'react';

const TMSTable = ({ headers, data, renderRow }) => {
    return (
        <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-900/50 border-b border-slate-700/50">
                            {headers.map((header, index) => (
                                <th key={index} className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/30">
                        {data.map((item, index) => (
                            <tr key={index} className="hover:bg-white/5 transition-colors group">
                                {renderRow(item)}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TMSTable;
