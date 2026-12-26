import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom' 
import Register from './components/Register'
import Login from './components/Login'
import Lobby from './components/Lobby'
import { io } from 'socket.io-client'
import Room from './components/Room'
import Landing from './components/Landing'

const socket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000');

function AppShell() {
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#222' }}>StudyRoom Arena</h1>
      <hr style={{ margin: '30px 0', borderColor: '#eee' }} />
      <Outlet />
    </div>
  )
}

function App() {
  
  useEffect(() => {
    socket.on("connect", () => {
      console.log("FRONTEND SUCCESS: Connected to Real-Time Server!");
    });
    return () => {
      socket.off("connect");
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page is full screen, with no app header */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login key="login" />} />
        <Route path="/register" element={<Register key="register" />} />

        {/* Every other page keeps the existing header and padding */}
        <Route element={<AppShell />}>
          <Route path="/lobby" element={<Lobby />} />
          <Route path="/room/:roomCode" element={<Room />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App