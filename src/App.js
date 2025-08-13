import React, { useState, useCallback } from 'react';

// Simple loading spinner component
const Spinner = () => (
  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
);

// Icon for the copy button
const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
);

// Main Application Component
export default function App() {
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);

  // Function to fetch a new address from our Netlify Function
  const getAddress = useCallback(async () => {
    setLoading(true);
    setError(null);
    setAddress(null);
    try {
      // This path points to our new JavaScript serverless function on Netlify.
      const response = await fetch('/.netlify/functions/address');
      if (!response.ok) {
        throw new Error('Network response was not ok. Is the API running?');
      }
      const data = await response.json();
      setAddress(data);
    } catch (err) {
      setError(err.message);
      console.error("Failed to fetch address:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Function to copy text to clipboard
  const copyToClipboard = (text, key) => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
    document.body.removeChild(textArea);
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-green-400">
            Smart Address Generator
          </h1>
          <p className="text-gray-400 mt-2">
            Powered by JavaScript <span className="text-yellow-400">Faker</span> and <span className="text-blue-400">React</span>
          </p>
        </header>

        {/* Generate Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={getAddress}
            disabled={loading}
            className="flex items-center justify-center bg-green-500 hover:bg-green-600 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300"
          >
            {loading ? <Spinner /> : 'Generate New Address'}
          </button>
        </div>

        {/* Results Area */}
        <div className="bg-gray-800 rounded-xl shadow-2xl p-6 min-h-[200px] flex items-center justify-center">
          {error && <p className="text-red-400 text-center">{error}</p>}
          
          {!address && !loading && !error && (
            <p className="text-gray-500">Click the button to generate an address.</p>
          )}

          {address && (
            <div className="w-full space-y-3">
              {Object.entries(address).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between bg-gray-700 p-3 rounded-md">
                  <span className="font-semibold text-gray-300 capitalize">{key.replace(/_/g, ' ')}:</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-green-300 text-right">{value}</span>
                    <button 
                      onClick={() => copyToClipboard(value, key)}
                      className="text-gray-400 hover:text-white transition-colors"
                      title={"Copy " + key}
                    >
                      {copiedKey === key ? 'Copied!' : <CopyIcon />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Footer */}
        <footer className="text-center mt-8 text-gray-500 text-sm">
            <p>Created by Gemini for Kabir.</p>
            <p>A demonstration of a React frontend with a JavaScript Serverless Function on Netlify.</p>
        </footer>
      </div>
    </div>
  );
}