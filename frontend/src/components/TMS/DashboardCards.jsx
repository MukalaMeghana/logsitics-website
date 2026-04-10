import React from 'react';

const Card = ({ title, children, className = '' }) => {
    return (
        <div className={`bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden ${className}`}>
            {title && (
                <div className="px-6 py-4 border-b border-slate-100">
                    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                </div>
            )}
            <div className="px-6 py-5">
                {children}
            </div>
        </div>
    );
};

export default Card;
