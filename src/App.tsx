import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './contexts/AppContext';
import { Layout } from './components/layout/Layout';

// Coach Pages
import { Dashboard } from './pages/coach/Dashboard';
import { AIAgents } from './pages/coach/AIAgents';
import { ConfigureAgent } from './pages/coach/ConfigureAgent';
import { ClientList } from './pages/coach/ClientList';

// Client Pages
import { Chat } from './pages/client/Chat';
import { Outputs } from './pages/client/Outputs';

// Settings placeholder
import { Settings } from './pages/Settings';

const AppRoutes: React.FC = () => {
  const { currentRole } = useApp();

  return (
    <Layout>
      <Routes>
        {currentRole === 'coach' ? (
          <>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/agents" element={<AIAgents />} />
            <Route path="/agents/configure/:id" element={<ConfigureAgent />} />
            <Route path="/agents/new" element={<ConfigureAgent />} />
            <Route path="/clients" element={<ClientList />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </>
        ) : (
          <>
            <Route path="/chat" element={<Chat />} />
            <Route path="/outputs" element={<Outputs />} />
            <Route path="/" element={<Navigate to="/chat" replace />} />
          </>
        )}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <AppRoutes />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;