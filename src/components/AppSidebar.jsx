import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import {
  Search,
  LayoutDashboard,
  FileText,
  CheckSquare,
  Mail,
  Calendar,
  Bell,
  BarChart2,
  Users,
  Building2,
  Puzzle,
  Settings,
} from 'lucide-react';

const NAV_MAIN = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Notes',     icon: FileText,        path: '/notes' },
  { name: 'Tasks',     icon: CheckSquare,     path: '/tasks' },
  { name: 'Emails',    icon: Mail,            path: '/emails' },
  { name: 'Calendars', icon: Calendar,        path: '/calendars' },
  { name: 'Notifications', icon: Bell,        path: '/notifications' },
];

const NAV_DB = [
  { name: 'Analytics',    icon: BarChart2, path: '/analytics' },
  { name: 'Contacts',     icon: Users,     path: '/contacts' },
  { name: 'Companies',    icon: Building2, path: '/companies' },
  { name: 'Integrations', icon: Puzzle,    path: '/integrations' },
  { name: 'Settings',     icon: Settings,  path: '/settings' },
];

const AppSidebar = ({ onNotificationClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleItemClick = (path, name) => {
    if (name === 'Notifications' && onNotificationClick) {
      onNotificationClick();
    } else {
      navigate(path);
    }
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 bg-black rounded-xl flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-lg">V</span>
          </div>
          <span className="font-semibold text-xl group-data-[collapsible=icon]:hidden">Venture</span>
        </div>
        <div className="px-2 group-data-[collapsible=icon]:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input placeholder="Search" className="pl-9 h-9" />
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {NAV_MAIN.map(({ name, icon: Icon, path }) => {
            const active = location.pathname === path;
            return (
              <SidebarMenuItem key={name}>
                <div
                  onClick={() => handleItemClick(path, name)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                    active ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="group-data-[collapsible=icon]:hidden">{name}</span>
                </div>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>

        <div className="px-4 pt-4 pb-1 text-xs font-semibold text-gray-400 tracking-widest group-data-[collapsible=icon]:hidden">
          DATABASE
        </div>

        <SidebarMenu>
          {NAV_DB.map(({ name, icon: Icon, path }) => {
            const active = location.pathname === path;
            return (
              <SidebarMenuItem key={name}>
                <div
                  onClick={() => navigate(path)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                    active ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="group-data-[collapsible=icon]:hidden">{name}</span>
                </div>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold shrink-0">
            M
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <p className="font-medium text-sm">Marketing Team's</p>
            <p className="text-xs text-gray-500">Team Workspace</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
