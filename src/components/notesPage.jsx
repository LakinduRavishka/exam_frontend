import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Search, Plus, SortAsc, HelpCircle, Bell } from 'lucide-react';
import AppSidebar from './AppSidebar';
import NotificationPanel from './notification';
import CreateNoteModal from './CreateNoteModal';
import { notesService } from '../services/notesService';
import { useAuth } from '../contexts/AuthContext';

const NoteCard = ({ title, description, status, createdAt, assignedTo, onClick }) => {
  // Transform backend data for display
  const displayTags = status ? [status.charAt(0).toUpperCase() + status.slice(1)] : [];
  
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={onClick}>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          {displayTags.map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs">{tag}</Badge>
          ))}
        </div>
        <CardTitle className="text-lg leading-tight mt-2">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        <p className="text-sm text-gray-600 line-clamp-3">{description}</p>
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${assignedTo}`} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">You</p>
              <p className="text-xs text-gray-500">{new Date(createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const SORT_OPTIONS = ['Default', 'Title', 'Author', 'Date'];

const NotesPage = () => {
  const { user, logout } = useAuth();
  const [search, setSearch] = useState('');
  const [sortIndex, setSortIndex] = useState(0);
  const [filterLabel, setFilterLabel] = useState('');
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const data = await notesService.getNotes();
      setNotes(data.notes || []);
    } catch (err) {
      setError('Failed to fetch notes');
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNote = async (noteData) => {
    try {
      console.log('NotesPage: Creating note with data:', noteData);
      const newNote = await notesService.createNote(noteData);
      console.log('NotesPage: Note created successfully:', newNote);
      
      // Add the new note to the beginning of the list
      if (newNote.note) {
        setNotes(prev => [newNote.note, ...prev]);
      } else {
        // If response structure is different
        setNotes(prev => [newNote, ...prev]);
      }
      
      console.log('NotesPage: Notes list updated');
    } catch (err) {
      console.error('NotesPage: Error creating note:', err);
      alert('Failed to create note: ' + (err.response?.data?.message || err.message));
      throw err;
    }
  };

  const allLabels = [...new Set(notes.map(n => n.status).filter(Boolean))];

  const filtered = notes
    .filter(n => {
      const q = search.toLowerCase();
      const matchSearch = !q || n.title.toLowerCase().includes(q) || n.description.toLowerCase().includes(q);
      const matchLabel = !filterLabel || n.status === filterLabel.toLowerCase();
      return matchSearch && matchLabel;
    })
    .sort((a, b) => {
      const sort = SORT_OPTIONS[sortIndex];
      if (sort === 'Title') return a.title.localeCompare(b.title);
      if (sort === 'Author') return 0; // All notes by same user
      if (sort === 'Date') return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
        <AppSidebar onNotificationClick={() => setIsNotificationOpen(true)} />

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="h-16 border-b bg-white px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <span className="font-semibold text-2xl">Notes</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <Input placeholder="Search notes..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 h-9 w-52" />
              </div>
              <Button variant="outline" size="sm" className="gap-2" onClick={() => setSortIndex(i => (i + 1) % SORT_OPTIONS.length)}>
                <SortAsc className="h-4 w-4" />{SORT_OPTIONS[sortIndex]}
              </Button>
              <select value={filterLabel} onChange={e => setFilterLabel(e.target.value)} className="h-9 rounded-md border border-input bg-background px-3 text-sm">
                <option value="">All Labels</option>
                {allLabels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <Button className="gap-2 bg-black text-white hover:bg-gray-800" onClick={() => setIsCreateModalOpen(true)}>
                <Plus className="h-4 w-4" />Add Notes
              </Button>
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
            {loading ? (
              <div className="flex items-center justify-center h-48 text-gray-400 text-sm">Loading notes...</div>
            ) : error ? (
              <div className="flex items-center justify-center h-48 text-red-500 text-sm">{error}</div>
            ) : filtered.length === 0 ? (
              <div className="flex items-center justify-center h-48 text-gray-400 text-sm">No notes match your search.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((note) => (
                  <NoteCard 
                    key={note._id} 
                    title={note.title}
                    description={note.description}
                    status={note.status}
                    createdAt={note.createdAt}
                    assignedTo={note.assignedTo}
                    onClick={() => console.log('Note clicked:', note)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <NotificationPanel 
        isOpen={isNotificationOpen} 
        onClose={() => setIsNotificationOpen(false)} 
      />
      
      <CreateNoteModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateNote={handleCreateNote}
      />
    </SidebarProvider>
  );
};

export default NotesPage;
