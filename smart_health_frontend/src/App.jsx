import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Book from './pages/Book';
import Dashboard from './pages/Dashboard';
import ClinicHeader from './components/ClinicHeader';
import Login from './pages/Login';
import Register from './pages/Register';
import DoctorList from "./pages/DoctorList";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorDetail from "./pages/DoctorDetail";
import ContactUs from "./pages/ContactUs";

import PatientDashboard from "./pages/PatientDashboard";
import AdminDashboard from "./pages/AdminDashboard";


export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <ClinicHeader />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/doctors" element={<DoctorList />} />
          <Route path="/contact" element={<ContactUs />} />
          
          {/* Patient routes */}
          <Route path="/doctor/:id" element={<DoctorDetail />} />
          <Route path="/book" element={<Book />} />
          <Route path="/dashboard" element={<Dashboard />} /> {/* Patient dashboard */}
          
          {/* Doctor routes */}
          <Route path="/doctor/dashboard" element={<DoctorDashboard />} />

 <Route path="/patient/dashboard" element={<PatientDashboard />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
        
          {/* Catch-all */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-sm text-gray-600">
          © {new Date().getFullYear()} Smart Health Clinic — Built with ❤️
        </div>
      </footer>
    </div>
  );
}
