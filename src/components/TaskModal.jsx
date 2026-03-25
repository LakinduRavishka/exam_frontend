'use client';

import React from 'react';
import { X, Plus, Calendar, Paperclip, Send, MoreHorizontal, ChevronUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

/* ── Checklist Section ─────────────────────────────────────────────────────── */
const ChecklistSection = ({ title, items, onToggle, onAdd }) => {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <div>
      <Separator className="mb-4" />
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => setCollapsed(c => !c)}
          className="flex items-center gap-2 font-medium text-sm hover:text-black transition-colors"
        >
          {collapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          {title}
        </button>
      </div>

      {!collapsed && (
        <div className="space-y-1 mb-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-1 py-2 rounded-md hover:bg-gray-50 group"
            >
              <Checkbox
                checked={item.done}
                onChange={() => onToggle(i)}
                className="shrink-0"
              />
              <span className={`flex-1 text-sm ${item.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                {item.text}
              </span>
              <MoreHorizontal className="h-4 w-4 text-gray-300 group-hover:text-gray-400 cursor-pointer shrink-0" />
            </div>
          ))}
        </div>
      )}

      <button
        onClick={onAdd}
        className="flex items-center gap-1 text-sm text-gray-500 hover:text-black transition-colors mt-1"
      >
        <Plus className="h-4 w-4" /> Add Item
      </button>
    </div>
  );
};

/* ── Main Modal ────────────────────────────────────────────────────────────── */
const TaskModal = ({ isOpen, onClose, task }) => {
  const [checklistItems, setChecklistItems] = React.useState([
    { text: 'Prepare Design Document',        done: false },
    { text: 'Document Signature',             done: false },
    { text: 'Pitch Deck Presentation Design', done: false },
  ]);

  const [sprintItems, setSprintItems] = React.useState([
    { text: 'Prepare Design Document', done: false },
    { text: 'Document Signature',      done: false },
  ]);

  const [comment, setComment] = React.useState('');
  const [showActivity, setShowActivity] = React.useState(true);
  const [activity, setActivity] = React.useState([
    {
      user: 'Frank Edward',
      avatar: 'https://i.pravatar.cc/150?u=frank',
      time: '3 hours ago',
      team: 'Design Team',
      content: '@brianf have you update this design so we can use it on next meeting?',
      action: 'mentioned you in a comment in',
      actionBold: 'Design Team Reports',
    },
    {
      user: 'James Wong',
      avatar: 'https://i.pravatar.cc/150?u=james',
      time: 'Aug 24',
      team: 'Design Team',
      content: '',
      action: 'Changed the due date of',
      actionBold: 'Monthly Team Meeting',
      actionSuffix: 'to Sep 12',
    },
  ]);

  if (!isOpen) return null;

  const toggleItem = (list, setList, i) =>
    setList(list.map((item, idx) => idx === i ? { ...item, done: !item.done } : item));

  const addItem = (list, setList) =>
    setList([...list, { text: 'New item', done: false }]);

  const sendComment = () => {
    if (!comment.trim()) return;
    setActivity(prev => [{
      user: 'Brian F.',
      avatar: 'https://i.pravatar.cc/150?u=brian',
      time: 'Just now',
      team: 'Design Team',
      content: comment,
      action: 'added a comment',
      actionBold: '',
    }, ...prev]);
    setComment('');
  };

  const title  = task?.title   ?? 'Monthly Product Discussion';
  const due    = task?.dueDate ?? '24 Jan 2023';
  const labels = task?.labels?.length
    ? task.labels
    : [
        { text: 'Internal',  className: 'bg-orange-100 text-orange-700 border-0' },
        { text: 'Marketing', className: 'bg-yellow-100 text-yellow-700 border-0' },
      ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-[640px] max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">

        {/* ── Header ── */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4 shrink-0">
          <h1 className="text-xl font-semibold leading-tight pr-4">{title}</h1>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors shrink-0 mt-0.5"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">

          {/* ── Left: Scrollable Content ── */}
          <div className="flex-1 px-6 pb-6 overflow-auto">

            {/* Description */}
            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-800 mb-1">Description</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Monthly Product Discussion by Design and Marketing Teams with CEO to Plan our
                future products sales and reports
              </p>
            </div>

            {/* Task Checklist */}
            <ChecklistSection
              title="Task Checklist"
              items={checklistItems}
              onToggle={i => toggleItem(checklistItems, setChecklistItems, i)}
              onAdd={() => addItem(checklistItems, setChecklistItems)}
            />

            {/* Daily Sprint */}
            <ChecklistSection
              title="Daily Sprint"
              items={sprintItems}
              onToggle={i => toggleItem(sprintItems, setSprintItems, i)}
              onAdd={() => addItem(sprintItems, setSprintItems)}
            />

            {/* Add New Checklist */}
            <Separator className="my-4" />
            <Button variant="outline" className="w-full h-11 text-sm font-medium border-dashed border-gray-300 text-gray-600">
              <Plus size={15} className="mr-1" /> Add New Checklist
            </Button>

            {/* Comment Input */}
            <div className="mt-5 flex items-center gap-2 border rounded-lg px-3 py-2 focus-within:ring-1 focus-within:ring-gray-300">
              <Input
                placeholder="Add Your Comment"
                value={comment}
                onChange={e => setComment(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendComment()}
                className="flex-1 border-0 shadow-none p-0 h-auto text-sm focus-visible:ring-0"
              />
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <Paperclip size={17} />
              </button>
              <button
                onClick={sendComment}
                className="text-gray-400 hover:text-black transition-colors"
              >
                <Send size={17} />
              </button>
            </div>

            {/* Activity */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium">Activity</h3>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 px-3"
                  onClick={() => setShowActivity(v => !v)}
                >
                  {showActivity ? 'Hide Activity Details' : 'Show Activity Details'}
                </Button>
              </div>

              {showActivity && (
                <div className="space-y-5">
                  {activity.map((act, i) => (
                    <div key={i} className="flex gap-3">
                      <Avatar className="w-8 h-8 shrink-0 mt-0.5">
                        <AvatarImage src={act.avatar} />
                        <AvatarFallback className="text-xs">{act.user[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm leading-snug">
                            <span className="font-semibold">{act.user}</span>{' '}
                            {act.action && <span className="text-gray-500">{act.action} </span>}
                            {act.actionBold && <span className="font-semibold">{act.actionBold}</span>}
                            {act.actionSuffix && <span className="text-gray-500"> {act.actionSuffix}</span>}
                          </p>
                          <MoreHorizontal className="h-4 w-4 text-gray-300 hover:text-gray-500 cursor-pointer shrink-0 mt-0.5" />
                        </div>
                        {act.content && (
                          <div className="mt-2 bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-700">
                            {act.content}
                          </div>
                        )}
                        <p className="text-xs text-gray-400 mt-1.5">
                          {act.time} <span className="mx-1">|</span> {act.team}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── Right: Details Panel ── */}
          <div className="w-48 border-l px-5 py-6 flex flex-col gap-6 shrink-0 overflow-auto">

            {/* Member */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Member</span>
                <button className="text-gray-400 hover:text-black transition-colors">
                  <Plus size={16} />
                </button>
              </div>
              <div className="flex -space-x-2">
                {['a', 'b', 'c'].map((u, i) => (
                  <Avatar key={i} className="w-8 h-8 ring-2 ring-white">
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${u}`} />
                    <AvatarFallback className="text-xs">U</AvatarFallback>
                  </Avatar>
                ))}
              </div>
            </div>

            {/* Due Date */}
            <div>
              <span className="text-sm font-medium block mb-2">Due Date</span>
              <button className="flex items-center gap-2 border rounded-lg px-3 py-2 w-full text-sm hover:bg-gray-50 transition-colors">
                <Calendar className="h-4 w-4 text-gray-400 shrink-0" />
                <span className="flex-1 text-left text-gray-700">{due}</span>
                <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />
              </button>
            </div>

            {/* Labels */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Labels</span>
                <button className="text-gray-400 hover:text-black transition-colors">
                  <Plus size={16} />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {labels.map((l, i) => (
                  <span
                    key={i}
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      l.className ?? 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {l.text}
                  </span>
                ))}
              </div>
            </div>

            {/* Attachment */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Attachment</span>
                <button className="text-gray-400 hover:text-black transition-colors">
                  <Plus size={16} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
