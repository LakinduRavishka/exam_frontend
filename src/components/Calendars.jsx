import React, { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { HelpCircle, Bell } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import AppSidebar from './AppSidebar';
import NotificationPanel from './notification';
import { useAuth } from '../contexts/AuthContext';

const Calendars = () => {
  const { user, logout } = useAuth();
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
        <AppSidebar onNotificationClick={() => setIsNotificationOpen(true)} />

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="h-16 border-b bg-white px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <span className="font-semibold text-2xl">Calendars</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-4 ml-4">
                <HelpCircle className="h-5 w-5 text-gray-500 cursor-pointer" />
                <Bell 
                  className="h-5 w-5 text-gray-500 cursor-pointer hover:text-gray-700" 
                  onClick={() => setIsNotificationOpen(true)}
                />
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${user?.email}`} />
                    <AvatarFallback>{user?.name?.[0] || 'U'}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{user?.name || 'User'}</p>
                    <button 
                      onClick={logout}
                      className="text-xs text-gray-500 hover:text-gray-700"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-auto p-8">
            <div className="text-center py-20">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Calendars</h1>
              <p className="text-gray-600 mb-8">Calendar management coming soon...</p>
              <div className="text-sm text-gray-500">
                This page will show your calendar, meetings, and schedule management.
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <NotificationPanel 
        isOpen={isNotificationOpen} 
        onClose={() => setIsNotificationOpen(false)} 
      />
    </SidebarProvider>
  );
};

export default Calendars;