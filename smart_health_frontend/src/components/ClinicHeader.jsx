import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function ClinicHeader(){
  const loc = useLocation()
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">SH</div>
          <div>
            <div className="font-bold">Smart Health</div>
            <div className="text-xs text-gray-500">Clinic Appointment System</div>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link className={`px-3 py-2 rounded ${loc.pathname === '/' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`} to="/">Home</Link>
          <Link className={`px-3 py-2 rounded ${loc.pathname === '/book' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`} to="/book">Book Appointment</Link>
          <Link className={`px-3 py-2 rounded ${loc.pathname === '/dashboard' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`} to="/dashboard">My Appointments</Link>
          <Link className={`px-3 py-2 rounded ${loc.pathname === '/register' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`} to="/register">Register</Link>
          <Link className={`px-3 py-2 rounded ${loc.pathname === '/login' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`} to="/doctors">Doctors</Link>
          
        </nav>
      </div>
    </header>
  )
}
