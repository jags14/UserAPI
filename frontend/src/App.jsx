import { useState } from 'react'
import {Navigate, Routes, Route} from 'react-router-dom'
import Signup from './pages/Signup.jsx'
import Login from './pages/Login.jsx'
import { useAuth } from './context/AuthContext.js'
import './App.css'


function GuestRoute({children}){
  const { isAuthenticated } = useAuth();
  if(isAuthenticated){
    return <Navigate to="/getMe" replace />
  }
  return children;
}

function ProtectedRoute({ children }){
  const { isAuthenticated } = useAuth();

  if(!isAuthenticated){
    return <Navigate to='/login' />
  }
  return children;
}

function App() {
  return(
    <Routes>
      <Route
        path='/signup'
        element={<GuestRoute><Signup /></GuestRoute>}
      />
      <Route 
        path='/login'
        element={
          <GuestRoute>
            <Login />
          </GuestRoute>
        }
      />
    </Routes>
  )
}

export default App
