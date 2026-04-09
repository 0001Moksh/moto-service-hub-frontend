import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

// We will implement these views next
import LandingPage from '@/pages/LandingPage';
import OwnerRegistration from '@/pages/auth/OwnerRegistration';
import UnifiedLogin from '@/pages/auth/UnifiedLogin';
import OwnerDashboard from '@/pages/dashboard/OwnerDashboard';
import OwnerBookings from '@/pages/dashboard/OwnerBookings';
import OwnerEarnings from '@/pages/dashboard/OwnerEarnings';
import OwnerProfile from '@/pages/dashboard/OwnerProfile';
import OwnerCustomers from '@/pages/dashboard/OwnerCustomers';
import AdminLayout from '@/components/AdminLayout';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminVerification from '@/pages/admin/AdminVerification';
import AdminDisputes from '@/pages/admin/AdminDisputes';
import AdminPayouts from '@/pages/admin/AdminPayouts';
import AdminBookings from '@/pages/admin/AdminBookings';
import AdminSettings from '@/pages/admin/AdminSettings';

import OwnerLayout from '@/components/OwnerLayout';
import CustomerLayout from '@/components/CustomerLayout';
import CustomerHome from '@/pages/customer/CustomerHome';
import ShopDetails from '@/pages/customer/ShopDetails';
import BookingWizard from '@/pages/customer/BookingWizard';
import ServiceTracking from '@/pages/customer/ServiceTracking';
import CustomerVehicles from '@/pages/customer/CustomerVehicles';
import CustomerBookings from '@/pages/customer/CustomerBookings';

// Custom Route Guards
const ProtectedRoute = ({ allowedRoles }) => {
  const { isAuthenticated, role } = useAuthStore();
  
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(role)) return <Navigate to="/unauthorized" replace />;
  
  return <Outlet />;
};

// Application Router
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<UnifiedLogin />} />
        <Route path="/owner/register" element={<OwnerRegistration />} />
        
        {/* Protected Customer Routes */}
        <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
          <Route element={<CustomerLayout />}>
            <Route path="/customer/home" element={<CustomerHome />} />
            <Route path="/customer/dashboard" element={<Navigate to="/customer/home" replace />} />
            
            <Route path="/customer/shop/:shopId" element={<ShopDetails />} />
            <Route path="/customer/book/:shopId" element={<BookingWizard />} />
            <Route path="/customer/track/:bookingId" element={<ServiceTracking />} />
            
            <Route path="/customer/vehicles" element={<CustomerVehicles />} />
            <Route path="/customer/bookings" element={<CustomerBookings />} />
          </Route>
        </Route>
        
        {/* Protected Owner Routes */}
        <Route element={<ProtectedRoute allowedRoles={['owner']} />}>
          <Route element={<OwnerLayout />}>
            <Route path="/shop/:shopId/dashboard" element={<OwnerDashboard />} />
            <Route path="/shop/:shopId/bookings" element={<OwnerBookings />} />
            <Route path="/shop/:shopId/earnings" element={<OwnerEarnings />} />
            <Route path="/shop/:shopId/profile" element={<OwnerProfile />} />
            <Route path="/shop/:shopId/customers" element={<OwnerCustomers />} />
          </Route>
          {/* Default redirect if an owner hits a generic route */}
          <Route path="/owner/dashboard" element={<Navigate to="/shop/1/dashboard" replace />} />
        </Route>



        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/verification" element={<AdminVerification />} />
            <Route path="/admin/disputes" element={<AdminDisputes />} />
            <Route path="/admin/payouts" element={<AdminPayouts />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
        </Route>

        {/* Fallbacks */}
        <Route path="/unauthorized" element={<div>Access Denied (403)</div>} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
