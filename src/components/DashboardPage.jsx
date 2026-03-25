import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { 
  Search, 
  Plus, 
  HelpCircle, 
  Bell,
  FileText,
  CheckSquare,
  Users,
  TrendingUp,
  Calendar,
  Clock,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import AppSidebar from './AppSidebar';
import NotificationPanel from './notification';
import { useAuth } from '../contexts/AuthContext';
import { notesService } from '../services/notesService';

const StatCard = ({ title, value, change, icon: Icon, color = "blue" }) => (
  <Card className="hover:shadow-md transition-shadow">
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change && (
            <p className={`text-xs ${change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {change} from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full bg-${color}-100`}>
          <Icon className={`h-6 w-6 text-${color}-600`} />
        </div>
      </div>
    </CardContent>
  </Card>
);

const RecentActivityItem = ({ type, title, time, user, status }) => (
  <div className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
    <div className={`p-2 rounded-full ${
      type === 'note' ? 'bg-blue-100' : 
      type === 'task' ? 'bg-green-100' : 'bg-purple-100'
    }`}>
      {type === 'note' ? <FileText className="h-4 w-4 text-blue-600" /> :
       type === 'task' ? <CheckSquare className="h-4 w-4 text-green-600" /> :
       <Users className="h-4 w-4 text-purple-600" />}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-gray-900 truncate">{title}</p>
      <p className="text-xs text-gray-500">{user} • {time}</p>
    </div>
    {status && (
      <Badge variant={status === 'completed' ? 'default' : 'secondary'} className="text-xs">
        {status}
      </Badge>
    )}
  </div>
);

const QuickActionCard = ({ title, description, icon: Icon, onClick, color = "gray" }) => (
  <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={onClick}>
    <CardContent className="p-6 text-center">
      <div className={`mx-auto w-12 h-12 rounded-full bg-${color}-100 flex items-center justify-center mb-4`}>
        <Icon className={`h-6 w-6 text-${color}-600`} />
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </CardContent>
  </Card>
);

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [stats, setStats] = useState({
    totalNotes: 0,
    totalTasks: 0,
    completedTasks: 0,
    teamMembers: 5
  });
  const [recentNotes, setRecentNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch notes data
      const notesData = await notesService.getNotes();
      const notes = notesData.notes || [];
      
      setStats(prev => ({
        ...prev,
        totalNotes: notes.length
      }));
      
      // Get recent notes (last 5)
      setRecentNotes(notes.slice(0, 5));
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const recentActivity = [
    { type: 'note', title: 'Monthly Product Discussion', time: '2 hours ago', user: 'You', status: 'draft' },
    { type: 'task', title: 'Update Social Media Post', time: '4 hours ago', user: 'You', status: 'completed' },
    { type: 'note', title: 'Team Meeting Notes', time: '1 day ago', user: 'You', status: 'published' },
    { type: 'task', title: 'Revenue Analysis', time: '2 days ago', user: 'You', status: 'in-progress' },
    { type: 'meeting', title: 'Client Presentation', time: '3 days ago', user: 'Team', status: 'completed' }
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
        <AppSidebar onNotificationClick={() => setIsNotificationOpen(true)} />

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="h-16 border-b bg-white px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <span className="font-semibold text-2xl">Dashboard</span>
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

          {/* Main Content */}
          <div className="flex-1 overflow-auto p-8">
            {loading ? (
              <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
                Loading dashboard...
              </div>
            ) : (
              <div className="space-y-8">
                {/* Welcome Section */}
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Welcome back, {user?.name || 'User'}!
                  </h1>
                  <p className="text-gray-600">
                    Here's what's happening with your projects today.
                  </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatCard
                    title="Total Notes"
                    value={stats.totalNotes}
                    change="+12%"
                    icon={FileText}
                    color="blue"
                  />
                  <StatCard
                    title="Active Tasks"
                    value={stats.totalTasks}
                    change="+8%"
                    icon={CheckSquare}
                    color="green"
                  />
                  <StatCard
                    title="Completed"
                    value={stats.completedTasks}
                    change="+23%"
                    icon={TrendingUp}
                    color="purple"
                  />
                  <StatCard
                    title="Team Members"
                    value={stats.teamMembers}
                    change="+2"
                    icon={Users}
                    color="orange"
                  />
                </div>

                {/* Quick Actions */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <QuickActionCard
                      title="Create Note"
                      description="Add a new note or document"
                      icon={FileText}
                      color="blue"
                      onClick={() => window.location.href = '/notes'}
                    />
                    <QuickActionCard
                      title="New Task"
                      description="Create and assign a new task"
                      icon={Plus}
                      color="green"
                      onClick={() => window.location.href = '/tasks'}
                    />
                    <QuickActionCard
                      title="Schedule Meeting"
                      description="Set up a team meeting"
                      icon={Calendar}
                      color="purple"
                      onClick={() => window.location.href = '/calendars'}
                    />
                    <QuickActionCard
                      title="View Analytics"
                      description="Check performance metrics"
                      icon={BarChart3}
                      color="orange"
                      onClick={() => window.location.href = '/analytics'}
                    />
                  </div>
                </div>

                {/* Recent Activity & Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Recent Activity */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="h-5 w-5" />
                        Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {recentActivity.map((activity, index) => (
                        <RecentActivityItem key={index} {...activity} />
                      ))}
                      <div className="pt-4">
                        <Button variant="outline" className="w-full">
                          View All Activity
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Notes */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Recent Notes
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {recentNotes.length > 0 ? (
                        recentNotes.map((note) => (
                          <div key={note._id} className="border-l-4 border-blue-500 pl-4">
                            <h4 className="font-medium text-gray-900">{note.title}</h4>
                            <p className="text-sm text-gray-600 line-clamp-2">{note.description}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="secondary" className="text-xs">
                                {note.status}
                              </Badge>
                              <span className="text-xs text-gray-400">
                                {new Date(note.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-center py-8">
                          No notes yet. Create your first note!
                        </p>
                      )}
                      <div className="pt-4">
                        <Button variant="outline" className="w-full" onClick={() => window.location.href = '/notes'}>
                          View All Notes
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Progress Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PieChart className="h-5 w-5" />
                      This Week's Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{stats.totalNotes}</div>
                        <div className="text-sm text-gray-600">Notes Created</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{stats.completedTasks}</div>
                        <div className="text-sm text-gray-600">Tasks Completed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">85%</div>
                        <div className="text-sm text-gray-600">Weekly Goal</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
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

export default DashboardPage;