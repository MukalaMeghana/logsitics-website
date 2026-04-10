import React from 'react';

const DashboardLayout = ({ children, title }) => {
    return (
        <div className="min-h-screen bg-slate-900 flex flex-col">
                {/* Top Header/Breadcrumb */}
                <header className="h-14 border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl flex items-center px-8 sticky top-0 z-40">
                    <div className="flex items-center space-x-2 text-sm text-slate-400">
                        <span className="cursor-pointer hover:text-white transition-colors">Default Team</span>
                        <span className="text-slate-600">/</span>
                        <span className="text-blue-400 font-semibold">{title || 'Dashboard'}</span>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="p-8">
                    {children}
                </main>
        </div>
    );
};

export default DashboardLayout;
