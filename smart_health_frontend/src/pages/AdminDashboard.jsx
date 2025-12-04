import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Protection - redirect if not admin
  React.useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user.role !== 'admin') {
      navigate(`/${user.role}/dashboard`);
    }
  }, [user, navigate]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Redirecting...</div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    localStorage.removeItem('user');
    navigate('/login');
  };

  const stats = {
    totalDoctors: 12,
    totalPatients: 45,
    totalAppointments: 78,
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-6">Admin Menu</h2>
        <nav className="flex flex-col gap-4 text-gray-700">
          <a href="#" className="hover:text-blue-600">Dashboard</a>
          <a href="#" className="hover:text-blue-600">Manage Doctors</a>
          <a href="#" className="hover:text-blue-600">Manage Patients</a>
          <a href="#" className="hover:text-blue-600">Appointments</a>
          <button 
            onClick={handleLogout}
            className="text-red-500 hover:text-red-600 text-left"
          >
            Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-10">
        <div className="bg-white p-6 rounded-2xl shadow mb-6">
          <h1 className="text-3xl font-semibold mb-2">Welcome, {user.name}!</h1>
          <p className="text-gray-600">Email: {user.email}</p>
          <p className="text-gray-600">Phone: {user.phone}</p>
          <p className="text-gray-600">Role: {user.role}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow mb-6">
          <h2 className="text-2xl font-semibold mb-4">Quick Stats</h2>
          <div className="grid grid-cols-3 gap-6 mt-4">
            <div className="bg-blue-100 p-4 rounded-lg text-center">
              <h2 className="text-xl font-bold">{stats.totalDoctors}</h2>
              <p>Doctors</p>
            </div>
            <div className="bg-green-100 p-4 rounded-lg text-center">
              <h2 className="text-xl font-bold">{stats.totalPatients}</h2>
              <p>Patients</p>
            </div>
            <div className="bg-yellow-100 p-4 rounded-lg text-center">
              <h2 className="text-xl font-bold">{stats.totalAppointments}</h2>
              <p>Appointments</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;