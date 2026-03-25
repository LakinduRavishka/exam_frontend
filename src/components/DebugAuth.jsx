import React, { useState } from 'react';
import { authService } from '../services/authService';

const DebugAuth = () => {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testRegistration = async () => {
    setLoading(true);
    setResult('Testing registration...');
    
    try {
      const testUser = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      };
      
      console.log('Sending registration request:', testUser);
      const response = await authService.register(testUser);
      console.log('Registration response:', response);
      
      setResult(`Success: ${JSON.stringify(response, null, 2)}`);
    } catch (error) {
      console.error('Registration error:', error);
      setResult(`Error: ${JSON.stringify({
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      }, null, 2)}`);
    } finally {
      setLoading(false);
    }
  };

  const testBackendHealth = async () => {
    setLoading(true);
    setResult('Testing backend health...');
    
    try {
      const response = await fetch('http://localhost:5000/api/health');
      const data = await response.json();
      console.log('Health check response:', data);
      setResult(`Backend Health: ${JSON.stringify(data, null, 2)}`);
    } catch (error) {
      console.error('Health check error:', error);
      setResult(`Backend Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Debug Authentication</h1>
      
      <div className="space-y-4 mb-6">
        <button
          onClick={testBackendHealth}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          Test Backend Health
        </button>
        
        <button
          onClick={testRegistration}
          disabled={loading}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
        >
          Test Registration
        </button>
      </div>
      
      {result && (
        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-bold mb-2">Result:</h3>
          <pre className="whitespace-pre-wrap text-sm">{result}</pre>
        </div>
      )}
    </div>
  );
};

export default DebugAuth;