import api from '../lib/api';

export const notesService = {
  // Get all notes
  getNotes: async () => {
    const response = await api.get('/notes');
    return { notes: response.data }; // Wrap in notes object for consistency
  },

  // Get single note by ID
  getNoteById: async (id) => {
    const response = await api.get(`/notes/${id}`);
    return response.data;
  },

  // Create new note
  createNote: async (noteData) => {
    // Transform frontend data to backend format
    const backendData = {
      title: noteData.title.trim(),
      description: noteData.content.trim(), // Map content to description
    };
    
    // Handle status/tags - map to valid backend enum values
    if (noteData.tags && noteData.tags.length > 0) {
      const firstTag = noteData.tags[0].toLowerCase().trim();
      // Map common tags to valid status values
      const statusMap = {
        'weekly': 'weekly',
        'monthly': 'monthly', 
        'personal': 'personal',
        'business': 'business',
        'product': 'product',
        'badge': 'badge',
        'internal': 'internal',
        'marketing': 'marketing',
        'urgent': 'urgent',
        'work': 'business',
        'team': 'internal',
        'project': 'product'
      };
      backendData.status = statusMap[firstTag] || 'weekly';
    } else {
      backendData.status = 'weekly'; // Default status
    }
    
    console.log('Sending to backend:', backendData);
    const response = await api.post('/notes', backendData);
    return { note: response.data }; // Wrap in note object for consistency
  },

  // Update existing note
  updateNote: async (id, noteData) => {
    // Transform frontend data to backend format
    const backendData = {
      title: noteData.title.trim(),
      description: noteData.content.trim(),
    };
    
    // Handle status/tags
    if (noteData.tags && noteData.tags.length > 0) {
      const firstTag = noteData.tags[0].toLowerCase().trim();
      const statusMap = {
        'weekly': 'weekly',
        'monthly': 'monthly', 
        'personal': 'personal',
        'business': 'business',
        'product': 'product',
        'badge': 'badge',
        'internal': 'internal',
        'marketing': 'marketing',
        'urgent': 'urgent',
        'work': 'business',
        'team': 'internal',
        'project': 'product'
      };
      backendData.status = statusMap[firstTag] || 'weekly';
    } else {
      backendData.status = 'weekly';
    }
    
    const response = await api.put(`/notes/${id}`, backendData);
    return response.data;
  },

  // Delete note
  deleteNote: async (id) => {
    const response = await api.delete(`/notes/${id}`);
    return response.data;
  }
};