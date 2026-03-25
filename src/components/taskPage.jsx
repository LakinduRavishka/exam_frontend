import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogDescription, DialogFooter, DialogClose,
} from '@/components/ui/dialog';
import {
  Search, Plus, SortAsc, HelpCircle, Bell,
  MessageSquare, Paperclip, MoreHorizontal,
  CalendarDays, Tag, Users2,
} from 'lucide-react';
import AppSidebar from './AppSidebar';
import TaskModal from './TaskModal';
import NotificationPanel from './notification';


const tasksData = {
  planned: [
    { title: 'Monthly Product Discussion',          labels: [{ text: 'Internal', variant: 'secondary' }, { text: 'Marketing', variant: 'default' },  { text: 'Urgent', variant: 'destructive' }], dueDate: '24 Jan 2023', progress: '10/124', comments: 5,  attachments: 19, avatars: ['https://i.pravatar.cc/150?u=1', 'https://i.pravatar.cc/150?u=2'] },
    { title: 'Update New Social Media Post',         labels: [{ text: 'Marketing', variant: 'default' },  { text: 'Event',    variant: 'secondary' }, { text: 'Urgent', variant: 'destructive' }], dueDate: '18 Jan 2023', progress: '12/52',  comments: 1,  attachments: 1,  avatars: ['https://i.pravatar.cc/150?u=3'] },
    { title: 'Input Data for Monthly Sales Revenue', labels: [{ text: 'Internal', variant: 'secondary' }, { text: 'Document', variant: 'outline' },   { text: 'Marketing', variant: 'default' }],  dueDate: '31 Jan 2023', progress: '4/5',    comments: 2,  attachments: 0,  avatars: ['https://i.pravatar.cc/150?u=4', 'https://i.pravatar.cc/150?u=5'] },
  ],
  upcoming: [
    { title: 'Create Monthly Revenue Recap',  labels: [{ text: 'Report',   variant: 'secondary' }, { text: 'Event',     variant: 'outline' },   { text: 'Urgent', variant: 'destructive' }], dueDate: '11 Jan 2023', progress: '4/12',  comments: 1, attachments: 0,  avatars: ['https://i.pravatar.cc/150?u=6'] },
    { title: 'Uploading New Items to Marketplace', labels: [{ text: 'Internal', variant: 'secondary' }, { text: 'Marketing', variant: 'default' }, { text: 'Urgent', variant: 'destructive' }], dueDate: '09 Jan 2023', progress: '12/64', comments: 1, attachments: 23, avatars: ['https://i.pravatar.cc/150?u=7', 'https://i.pravatar.cc/150?u=8'] },
    { title: 'Monthly Product Discussion',    labels: [{ text: 'Marketing', variant: 'default' },  { text: 'Event',     variant: 'secondary' }, { text: 'Urgent', variant: 'destructive' }], dueDate: '12 Jan 2023', progress: '3/4',   comments: 2, attachments: 51, avatars: ['https://i.pravatar.cc/150?u=9', 'https://i.pravatar.cc/150?u=10'] },
  ],
  completed: [
    { title: 'Uploading New Items to Marketplace',   labels: [{ text: 'Report',   variant: 'secondary' }, { text: 'Document', variant: 'outline' }, { text: 'Marketing', variant: 'default' }], dueDate: '09 Jan 2023', progress: '2/15', comments: 12, attachments: 1,  avatars: ['https://i.pravatar.cc/150?u=11'] },
    { title: 'Input Data for Monthly Sales Revenue', labels: [{ text: 'Internal', variant: 'secondary' }, { text: 'Document', variant: 'outline' }, { text: 'Marketing', variant: 'default' }], dueDate: '13 Jan 2023', progress: '1/53', comments: 2,  attachments: 21, avatars: ['https://i.pravatar.cc/150?u=12'] },
  ],
};

const COLUMNS = [
  { key: 'planned',   label: 'Planned',   dot: 'bg-yellow-400' },
  { key: 'upcoming',  label: 'Upcoming',  dot: 'bg-blue-500'   },
  { key: 'completed', label: 'Completed', dot: 'bg-green-500'  },
];

const SORT_OPTIONS = ['Default', 'Title', 'Due Date'];


const LabelBadges = ({ labels }) => (
  <div className="flex items-center gap-1 flex-wrap">
    {labels.map((l, i) => (
      <Badge key={i} variant={l.variant} className="text-xs">{l.text}</Badge>
    ))}
  </div>
);

const AvatarStack = ({ avatars }) => (
  <div className="flex -space-x-2">
    {avatars.map((src, i) => (
      <Avatar key={i} className="w-6 h-6 ring-2 ring-white">
        <AvatarImage src={src} />
        <AvatarFallback className="text-xs">U{i}</AvatarFallback>
      </Avatar>
    ))}
  </div>
);

const StatusDot = ({ dot }) => <div className={`w-2 h-2 rounded-full shrink-0 ${dot}`} />;


const TaskCard = ({ onTaskClick, ...task }) => {
  const { title, labels, dueDate, progress, comments, attachments, avatars } = task;
  return (
  <Card onClick={() => onTaskClick?.(task)} className="hover:shadow-md transition-all cursor-pointer group">
    <CardHeader className="pb-3">
      <LabelBadges labels={labels} />
      <h3 className="font-semibold text-base mt-3 leading-tight group-hover:text-black transition-colors">
        {title}
      </h3>
    </CardHeader>
    <CardContent className="pt-0 space-y-4">
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>Due {dueDate}</span>
        <span className="font-medium">{progress}</span>
      </div>
      <AvatarStack avatars={avatars} />
      <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" />{comments}</span>
          <span className="flex items-center gap-1"><Paperclip className="h-3.5 w-3.5" />{attachments}</span>
        </div>
        <MoreHorizontal className="h-4 w-4 cursor-pointer hover:text-gray-600" />
      </div>
    </CardContent>
  </Card>
  );
};


const KanbanView = ({ filterAndSort, data, onAdd, onTaskClick }) => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    {COLUMNS.map(({ key, label, dot }) => {
      const tasks = filterAndSort(data[key]);
      return (
        <div key={key}>
          <div className="flex items-center gap-2 mb-4">
            <StatusDot dot={dot} />
            <span className="font-semibold">{label}</span>
            <span className="text-gray-400 text-sm">
              {tasks.length} {key === 'completed' ? 'completed' : 'open'} tasks
            </span>
          </div>
          <div className="space-y-4">
            {tasks.length === 0
              ? <p className="text-center text-sm text-gray-400 py-6">No tasks found.</p>
              : tasks.map((task, i) => <TaskCard key={i} {...task} onTaskClick={onTaskClick} />)
            }
            <Card onClick={onAdd} className="border-dashed border-2 hover:border-gray-300 cursor-pointer transition-colors">
              <CardContent className="py-6 text-center text-gray-400 text-sm font-medium flex items-center justify-center gap-1">
                <Plus className="h-4 w-4" />Create Task
              </CardContent>
            </Card>
          </div>
        </div>
      );
    })}
  </div>
);


const ListView = ({ filterAndSort, data, onAdd, onTaskClick }) => (
  <div className="space-y-6">
    {COLUMNS.map(({ key, label, dot }) => {
      const tasks = filterAndSort(data[key]);
      return (
        <div key={key}>
          <div className="flex items-center gap-2 mb-3">
            <StatusDot dot={dot} />
            <span className="font-semibold">{label}</span>
            <span className="text-gray-400 text-sm">{tasks.length} tasks</span>
          </div>
          <div className="bg-white rounded-xl border divide-y">
            {tasks.length === 0 ? (
              <p className="text-sm text-gray-400 px-4 py-3">No tasks found.</p>
            ) : (
              tasks.map((task, i) => (
                <div key={i} onClick={() => onTaskClick?.(task)} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer">
                  <StatusDot dot={dot} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{task.title}</p>
                    <LabelBadges labels={task.labels} />
                  </div>
                  <span className="text-xs text-gray-400 shrink-0">Due {task.dueDate}</span>
                  <span className="text-xs font-medium text-gray-600 shrink-0 w-14 text-right">{task.progress}</span>
                  <AvatarStack avatars={task.avatars} />
                  <div className="flex items-center gap-3 text-xs text-gray-400 shrink-0">
                    <span className="flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" />{task.comments}</span>
                    <span className="flex items-center gap-1"><Paperclip className="h-3.5 w-3.5" />{task.attachments}</span>
                  </div>
                  <MoreHorizontal className="h-4 w-4 text-gray-400 hover:text-gray-600 cursor-pointer shrink-0" />
                </div>
              ))
            )}
            <div onClick={onAdd} className="flex items-center gap-2 px-4 py-3 text-sm text-gray-400 hover:bg-gray-50 cursor-pointer transition-colors">
              <Plus className="h-4 w-4" />Create Task
            </div>
          </div>
        </div>
      );
    })}
  </div>
);


const TableView = ({ filterAndSort, data, onTaskClick }) => {
  const allTasks = Object.entries(data).flatMap(([status, taskList]) =>
    taskList.map(t => ({ ...t, status }))
  );
  const tasks = filterAndSort(allTasks);
  return (
    <div className="bg-white rounded-xl border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Labels</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead>Assignees</TableHead>
            <TableHead className="text-center">Activity</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center text-gray-400 py-10">No tasks found.</TableCell>
            </TableRow>
          ) : (
            tasks.map((task, i) => {
              const col = COLUMNS.find(c => c.key === task.status);
              return (
                <TableRow key={i} onClick={() => onTaskClick?.(task)} className="cursor-pointer">
                  <TableCell className="font-medium max-w-xs truncate">{task.title}</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1.5 text-sm">
                      <StatusDot dot={col?.dot ?? 'bg-gray-400'} />
                      <span className="capitalize">{task.status}</span>
                    </span>
                  </TableCell>
                  <TableCell><LabelBadges labels={task.labels} /></TableCell>
                  <TableCell className="text-sm text-gray-500 whitespace-nowrap">{task.dueDate}</TableCell>
                  <TableCell className="text-sm font-medium">{task.progress}</TableCell>
                  <TableCell><AvatarStack avatars={task.avatars} /></TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" />{task.comments}</span>
                      <span className="flex items-center gap-1"><Paperclip className="h-3.5 w-3.5" />{task.attachments}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <MoreHorizontal className="h-4 w-4 text-gray-400 hover:text-gray-600 cursor-pointer" />
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
};

// ─── Add Task Modal ──────────────────────────────────────────────────────────

const LABEL_OPTIONS = ['Internal', 'Marketing', 'Urgent', 'Event', 'Report', 'Document', 'Personal', 'Business'];
const STATUS_OPTIONS = ['planned', 'upcoming', 'completed'];

const emptyForm = {
  title: '', description: '', status: 'planned',
  dueDate: '', assignee: '', labels: [],
};

const AddTaskModal = ({ open, onOpenChange, onAdd }) => {
  const [form, setForm] = React.useState(emptyForm);
  const [error, setError] = React.useState('');

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const toggleLabel = (label) =>
    setForm(f => ({
      ...f,
      labels: f.labels.includes(label)
        ? f.labels.filter(l => l !== label)
        : [...f.labels, label],
    }));

  const handleSubmit = () => {
    if (!form.title.trim()) { setError('Title is required.'); return; }
    if (!form.dueDate)      { setError('Due date is required.'); return; }
    setError('');
    onAdd(form);
    setForm(emptyForm);
    onOpenChange(false);
  };

  const handleClose = () => { setForm(emptyForm); setError(''); onOpenChange(false); };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="relative">
        <DialogClose onClose={handleClose} />
        <DialogHeader>
          <DialogTitle>Add New Task</DialogTitle>
          <DialogDescription>Fill in the details below to create a new task.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Title <span className="text-red-500">*</span></label>
            <Input
              placeholder="e.g. Monthly Product Discussion"
              value={form.title}
              onChange={e => set('title', e.target.value)}
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Description</label>
            <Textarea
              placeholder="Add a description..."
              value={form.description}
              onChange={e => set('description', e.target.value)}
              rows={3}
            />
          </div>

          {/* Status + Due Date row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-gray-700 flex items-center gap-1 mb-1">
                <Users2 className="h-3.5 w-3.5" />Status
              </label>
              <select
                value={form.status}
                onChange={e => set('status', e.target.value)}
                className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm capitalize"
              >
                {STATUS_OPTIONS.map(s => (
                  <option key={s} value={s} className="capitalize">{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 flex items-center gap-1 mb-1">
                <CalendarDays className="h-3.5 w-3.5" />Due Date <span className="text-red-500">*</span>
              </label>
              <Input
                type="date"
                value={form.dueDate}
                onChange={e => set('dueDate', e.target.value)}
              />
            </div>
          </div>

          {/* Assignee */}
          <div>
            <label className="text-sm font-medium text-gray-700 flex items-center gap-1 mb-1">
              <Users2 className="h-3.5 w-3.5" />Assignee
            </label>
            <Input
              placeholder="e.g. Brian F."
              value={form.assignee}
              onChange={e => set('assignee', e.target.value)}
            />
          </div>

          {/* Labels */}
          <div>
            <label className="text-sm font-medium text-gray-700 flex items-center gap-1 mb-2">
              <Tag className="h-3.5 w-3.5" />Labels
            </label>
            <div className="flex flex-wrap gap-2">
              {LABEL_OPTIONS.map(label => (
                <button
                  key={label}
                  type="button"
                  onClick={() => toggleLabel(label)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                    form.labels.includes(label)
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>Cancel</Button>
          <Button className="bg-black hover:bg-gray-800 text-white" onClick={handleSubmit}>
            <Plus className="h-4 w-4 mr-1" />Create Task
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// ─── Page ────────────────────────────────────────────────────────────────────

const TasksPage = () => {
  const [search, setSearch]         = React.useState('');
  const [sortIndex, setSortIndex]   = React.useState(0);
  const [activeTab, setActiveTab]   = React.useState('List');
  const [modalOpen, setModalOpen]   = React.useState(false);
  const [tasks, setTasks]           = React.useState(tasksData);
  const [selectedTask, setSelectedTask] = React.useState(null);
  const [taskModalOpen, setTaskModalOpen] = React.useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = React.useState(false);

  const openTask = (task) => { setSelectedTask(task); setTaskModalOpen(true); };

  const handleAddTask = (form) => {
    const newTask = {
      title:       form.title,
      labels:      form.labels.map(l => ({ text: l, variant: 'secondary' })),
      dueDate:     new Date(form.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      progress:    '0/1',
      comments:    0,
      attachments: 0,
      avatars:     form.assignee ? [`https://i.pravatar.cc/150?u=${form.assignee}`] : [],
    };
    setTasks(prev => ({ ...prev, [form.status]: [...prev[form.status], newTask] }));
  };

  const filterAndSort = (taskList) =>
    taskList
      .filter(t => {
        const q = search.toLowerCase();
        return !q || t.title.toLowerCase().includes(q) || t.labels.some(l => l.text.toLowerCase().includes(q));
      })
      .sort((a, b) => {
        const sort = SORT_OPTIONS[sortIndex];
        if (sort === 'Title')    return a.title.localeCompare(b.title);
        if (sort === 'Due Date') return new Date(a.dueDate) - new Date(b.dueDate);
        return 0;
      });

  // pass live tasks state into views
  const liveData = tasks;

  return (
    <SidebarProvider>
      <AddTaskModal open={modalOpen} onOpenChange={setModalOpen} onAdd={handleAddTask} />
      <TaskModal isOpen={taskModalOpen} onClose={() => setTaskModalOpen(false)} task={selectedTask} />
      <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
        <AppSidebar onNotificationClick={() => setIsNotificationOpen(true)} />

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="h-16 border-b bg-white px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <span className="font-semibold text-2xl">Task</span>

              {/* Tab switcher */}
              <div className="flex items-center gap-1 text-sm font-medium">
                {['List', 'Kanban', 'Table'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-md transition-colors ${
                      activeTab === tab
                        ? 'bg-gray-100 text-black font-semibold'
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search tasks..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="pl-9 h-9 w-48"
                />
              </div>
              <Button
                variant="outline" size="sm" className="gap-2"
                onClick={() => setSortIndex(i => (i + 1) % SORT_OPTIONS.length)}
              >
                <SortAsc className="h-4 w-4" />{SORT_OPTIONS[sortIndex]}
              </Button>
              <Button className="gap-2 bg-black text-white hover:bg-gray-800" onClick={() => setModalOpen(true)}>
                <Plus className="h-4 w-4" />Add Task
              </Button>
              <div className="flex items-center gap-4 ml-2">
                <HelpCircle className="h-5 w-5 text-gray-500 cursor-pointer" />
                <Bell 
                  className="h-5 w-5 text-gray-500 cursor-pointer hover:text-gray-700" 
                  onClick={() => setIsNotificationOpen(true)}
                />
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="https://i.pravatar.cc/150?u=brian" />
                    <AvatarFallback>BF</AvatarFallback>
                  </Avatar>
                  <p className="text-sm font-medium">Brian F.</p>
                </div>
              </div>
            </div>
          </header>

          {/* View content */}
          <div className="flex-1 overflow-auto p-8">
            {activeTab === 'Kanban' && <KanbanView filterAndSort={filterAndSort} data={liveData} onAdd={() => setModalOpen(true)} onTaskClick={openTask} />}
            {activeTab === 'List'   && <ListView   filterAndSort={filterAndSort} data={liveData} onAdd={() => setModalOpen(true)} onTaskClick={openTask} />}
            {activeTab === 'Table'  && <TableView  filterAndSort={filterAndSort} data={liveData} onTaskClick={openTask} />}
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

export default TasksPage;
