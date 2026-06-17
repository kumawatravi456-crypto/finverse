import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/auth/Login';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/dashboard';
import Income from './pages/income';
import Expenses from './pages/expenses';
import Budget from './pages/budgets';
import Goals from './pages/goals';
import Learning from './pages/learning';
import AIAdvisor from './pages/ai-advisor';
import ProtectedRoute from './components/auth/ProtectedRoute';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        {/* Authenticated Routes with Dashboard Layout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/income" element={<Income />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/ai-advisor" element={<AIAdvisor />} />
            
            {/* Re-routes */}
            <Route path="/analytics" element={<Navigate to="/expenses" replace />} />
            <Route path="/budgets" element={<Navigate to="/budget" replace />} />
            <Route path="/coach" element={<Navigate to="/ai-advisor" replace />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
