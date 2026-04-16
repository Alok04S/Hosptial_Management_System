import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// SARE IMPORTS SAHI PATH KE SAATH
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard'; 
import SymptomChecker from './components/SymptomChecker'; 
import Appointments from './components/Appointments';
import AIAssistant from './components/AIAssistant';
import MedicalDashboard from './components/MedicalDashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard - Ek hi file (Dashboard.jsx) handle karegi */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Features */}
        <Route path="/symptoms" element={<SymptomChecker />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/medical-dashboard" element={<MedicalDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;