import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Decks from './pages/Decks';
import MySpace from './pages/MySpace';
import BottomNavbar from './components/BottomNavbar';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', position: 'relative' }}>
        {/* Page Content */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/decks" element={<Decks />} />
          <Route path="/myspace" element={<MySpace />} />
          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Global Bottom Navigation Bar */}
        <BottomNavbar />
      </div>
    </Router>
  );
}

export default App;
