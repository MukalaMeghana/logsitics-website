import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import WarehouseDashboard from './pages/WarehouseDashboard';
import WarehouseManagement from './pages/WarehouseManagement';
import VehicleManagement from './pages/VehicleManagement';
import DriverManagement from './pages/DriverManagement';
import DriverDashboard from './pages/DriverDashboard';
import ProductManagement from './pages/ProductManagement';
import { useAuth } from './context/AuthContext';
import Sidebar from './components/TMS/Sidebar';

import Shipments from './pages/TMS/Shipments';
import Carriers from './pages/TMS/Carriers';
import Customers from './pages/TMS/Customers';
import Facilities from './pages/TMS/Facilities';
import Organization from './pages/TMS/Organization';
import Planning from './pages/TMS/Planning';
import Tracking from './pages/TMS/Tracking';
import Billing from './pages/TMS/Billing';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;
  return children;
};

const DashboardSelector = () => {
  const { user } = useAuth();
  if (user.role === 'ADMIN') return <AdminDashboard />;
  if (user.role === 'WAREHOUSE_MANAGER') return <WarehouseDashboard />;
  if (user.role === 'CUSTOMER') return <CustomerDashboard />;
  if (user.role === 'DRIVER') return <DriverDashboard />;
  return <div className="p-8 text-white">Dashboard for {user.role} coming soon...</div>;
};

function App() {
  const { user } = useAuth();

  return (
    <div className="flex bg-slate-900 min-h-screen">
      {user && <Sidebar />}
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={
            <ProtectedRoute>
              <DashboardSelector />
            </ProtectedRoute>
          } />
          <Route path="/planning" element={<ProtectedRoute allowedRoles={['ADMIN']}><Planning /></ProtectedRoute>} />
          <Route path="/shipments" element={<ProtectedRoute allowedRoles={['ADMIN']}><Shipments /></ProtectedRoute>} />
          <Route path="/tracking" element={<ProtectedRoute allowedRoles={['ADMIN']}><Tracking /></ProtectedRoute>} />
          <Route path="/carriers" element={<ProtectedRoute allowedRoles={['ADMIN']}><Carriers /></ProtectedRoute>} />
          <Route path="/customers" element={<ProtectedRoute allowedRoles={['ADMIN']}><Customers /></ProtectedRoute>} />
          <Route path="/facilities" element={<ProtectedRoute allowedRoles={['ADMIN']}><Facilities /></ProtectedRoute>} />
          <Route path="/billing" element={<ProtectedRoute allowedRoles={['ADMIN', 'CUSTOMER']}><Billing /></ProtectedRoute>} />
          <Route path="/organization" element={<ProtectedRoute allowedRoles={['ADMIN']}><Organization /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
