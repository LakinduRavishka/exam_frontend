import React, { useState } from 'react';
import { notesService } from '../services/notesService';
import { useAuth } from '../contexts/AuthContext';

const DebugNotes = () => {
  const { user } = useAuth();
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState([]);

  const testCreateNote = async () => {
    setLoading(true);
    setResult('Testing note creation...');
    
    try {
      const testNote = {
        title: 'Test Note',
        content: 'This is a test note content',
        tags: ['Weekly', 'Test']
      };
      
      console.log('Creating note with data:', testNote);
      const response = await notesService.createNote(testNote);
      console.log('Create note response:', response);
      
      setResult(`Note Created: ${JSON.stringify(response, null, 2)}`);
      
      // Refresh notes list
      fetchNotes();
    } catch (error) {
      console.error('Create note error:', error);
      setResult(`Error: ${JSON.stringify({
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      }, null, 2)}`);
    } finally {
      setLoading(false);
    }
  };

  const fetchNotes = async () => {
    setLoading(true);
    setResult('Fetching notes...');
    
    try {
      console.log('Fetching notes...');
      const response = await notesService.getNotes();
      console.log('Fetch notes response:', response);
      
      setNotes(response.notes || []);
      setResult(`Notes Fetched: ${response.notes?.length || 0} notes found`);
    } catch (error) {
      console.error('Fetch notes error:', error);
      setResult(`Error: ${JSON.stringify({
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      }, null, 2)}`);
    } finally {
      setLoading(false);
    }
  };

  const testDirectAPI = async () => {
    setLoading(true);
    setResult('Testing direct API call...');
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setResult('Error: No authentication token found');
        return;
      }
      
      const testData = {
        title: 'Direct API Test',
        description: 'This is a direct API test with proper backend format.',
        status: 'weekly'
      };
      
      console.log('Direct API call with data:', testData);
      
      const response = await fetch('http://localhost:5000/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(testData)
      });
      
      const responseData = await response.json();
      console.log('Direct API response:', responseData);
      
      if (response.ok) {
        setResult(`Direct API Success: ${JSON.stringify(responseData, null, 2)}`);
        fetchNotes();
      } else {
        setResult(`Direct API Error: ${JSON.stringify(responseData, null, 2)}`);
      }
    } catch (error) {
      console.error('Direct API error:', error);
      setResult(`Direct API Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testAuth = async () => {
    setResult(`Current User: ${JSON.stringify(user, null, 2)}`);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Debug Notes</h1>
      
      <div className="space-y-4 mb-6">
        <button
          onClick={testAuth}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          Check Auth Status
        </button>
        
        <button
          onClick={fetchNotes}
          disabled={loading}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
        >
          Fetch Notes
        </button>
        
        <button
          onClick={testCreateNote}
          disabled={loading}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 disabled:opacity-50"
        >
          Create Test Note
        </button>
        
        <button
          onClick={testDirectAPI}
          disabled={loading}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
        >
          Test Direct API
        </button>
      </div>
      
      {result && (
        <div className="bg-gray-100 p-4 rounded mb-6">
          <h3 className="font-bold mb-2">Result:</h3>
          <pre className="whitespace-pre-wrap text-sm">{result}</pre>
        </div>
      )}
      
      {notes.length > 0 && (
        <div className="bg-white border rounded p-4">
          <h3 className="font-bold mb-4">Notes List ({notes.length}):</h3>
          <div className="space-y-4">
            {notes.map((note, index) => (
              <div key={note._id || index} className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold">{note.title}</h4>
                <p className="text-gray-600 text-sm">{note.description}</p>
                <div className="text-xs text-gray-400 mt-2">
                  Status: {note.status} | Created: {new Date(note.createdAt).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DebugNotes;