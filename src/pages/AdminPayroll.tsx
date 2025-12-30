
import React from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import DashboardHeader from '@/components/DashboardHeader';
import { useAuth } from '@/contexts/AuthContext';

const AdminPayroll = () => {
  const { user } = useAuth();

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader userName={user?.name} />
        
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">Payroll Management</h1>
            
            <div className="bg-white rounded-lg shadow p-4 md:p-6">
              <p className="text-gray-600">Payroll management features will be implemented here.</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminPayroll;
