'use client';

import React from 'react';
import { X, Bell, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const NotificationPanel = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      user: "Frank Edward",
      avatar: "https://i.pravatar.cc/150?u=frank",
      time: "3 hours ago",
      team: "Design Team",
      content: "@brianf have you update this design so we can use it on next meeting?",
      action: "mentioned you in a comment in Design Team Reports",
      type: "mention",
      hasReply: true,
    },
    {
      id: 2,
      user: "Elsa Wright",
      avatar: "https://i.pravatar.cc/150?u=elsa",
      time: "Yesterday",
      team: "Marketing Team",
      content: "Asking for edit access in Monthly Team Progress",
      type: "request",
      hasActions: true,
    },
    {
      id: 3,
      user: "James Wong",
      avatar: "https://i.pravatar.cc/150?u=james",
      time: "Aug 24",
      team: "Design Team",
      content: "@brianf let's we plan all this event by now",
      action: "mentioned you in a comment in Monthly Team Meeting",
      type: "mention",
      hasReply: true,
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/60 flex items-start justify-end z-50 p-4">
      <div 
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-gray-600" />
            <h2 className="text-xl font-semibold">Notifications</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={22} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b px-6">
          <div className="flex-1 py-4 border-b-2 border-black font-medium text-center cursor-pointer">
            All <span className="text-red-500 ml-1">12</span>
          </div>
          <div className="flex-1 py-4 text-gray-500 text-center cursor-pointer">Tasks</div>
          <div className="flex-1 py-4 text-gray-500 text-center cursor-pointer">Archived</div>
        </div>

        {/* Mark All as Read */}
        <div className="px-6 py-4 border-b flex items-center justify-between bg-gray-50">
          <Button variant="outline" size="sm" className="font-medium">
            Mark All as Read
          </Button>
          <div className="flex items-center gap-2 text-gray-400">
            <button>⇅</button>
            <button>⚙︎</button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-auto p-4 space-y-4">
          {notifications.map((notif) => (
            <div 
              key={notif.id}
              className="bg-white border rounded-2xl p-5 hover:shadow-sm transition-shadow"
            >
              <div className="flex gap-4">
                <Avatar className="w-10 h-10 mt-1">
                  <AvatarImage src={notif.avatar} />
                  <AvatarFallback>{notif.user[0]}</AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-semibold">{notif.user}</span>{' '}
                    <span className="text-gray-600">{notif.action || notif.content}</span>
                  </p>

                  {notif.content && notif.action && (
                    <div className="mt-3 bg-gray-50 border-l-4 border-blue-500 pl-4 py-2.5 text-sm italic text-gray-700">
                      {notif.content}
                    </div>
                  )}

                  <div className="flex items-center gap-3 mt-4 text-xs text-gray-500">
                    <span>{notif.time}</span>
                    <span>•</span>
                    <span>{notif.team}</span>
                  </div>

                  {/* Reply Button */}
                  {notif.hasReply && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-4 text-xs"
                    >
                      Reply
                    </Button>
                  )}

                  {/* Accept / Decline Buttons */}
                  {notif.hasActions && (
                    <div className="flex gap-3 mt-4">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                      >
                        ✕ Decline
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-black hover:bg-gray-800"
                      >
                        ✓ Accept
                      </Button>
                    </div>
                  )}
                </div>

                <button className="text-gray-300 hover:text-gray-400 self-start">⋯</button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Button */}
        <div className="p-4 border-t">
          <Button className="w-full py-6 text-base font-semibold bg-black hover:bg-gray-800">
            See all notifications
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;