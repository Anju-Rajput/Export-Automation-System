import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Buyers from "./pages/Buyers";
import ProtectedRoute from "./components/ProtectedRoute";
import BuyerSearch from "./pages/BuyerSearch";
import EmailValidation from "./pages/EmailValidation";
import AIEmail from "./pages/AIEmail";

function App() {
  return (
    
    <Routes>
      <Route path="/ai-email" element={<AIEmail />} />
      <Route
  path="/email-validation"
  element={<EmailValidation />}
/>
      <Route
        path="/search"
        element={<BuyerSearch />}
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/buyers" element={<Buyers />} />
      <Route path='/' element={<Login />} />
      <Route path='/dashboard' element={<Dashboard />} />
    </Routes>
  )
}

export default App