import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DoctorDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Simple protection - redirect if not doctor
  React.useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user.role !== 'doctor') {
      navigate(`/${user.role}/dashboard`);
    }
  }, [user, navigate]);

  if (!user || user.role !== 'doctor') {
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

  // Sample appointments data (you'll replace this with real data from your backend)
  const appointments = [
    { id: 1, patient: "John Doe", date: "Nov 12, 2025", time: "10:00 AM", status: "Confirmed" },
    { id: 2, patient: "Mary Smith", date: "Nov 13, 2025", time: "1:00 PM", status: "Pending" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-6">Doctor Menu</h2>
        <nav className="flex flex-col gap-4 text-gray-700">
          <a href="#" className="hover:text-blue-600">Dashboard</a>
          <a href="#" className="hover:text-blue-600">Appointments</a>
          <a href="#" className="hover:text-blue-600">Availability</a>
          <a href="#" className="hover:text-blue-600">Profile Settings</a>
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
          <h1 className="text-3xl font-semibold mb-2">Welcome, Dr. {user.name}!</h1>
          <p className="text-gray-600">Email: {user.email}</p>
          <p className="text-gray-600">Phone: {user.phone}</p>
          <p className="text-sm text-gray-500 mt-2">
            {/* You can add specialization to your user model later */}
            Specialization: Cardiologist (add this field to your database)
          </p>
          <p className="text-sm text-gray-500">Availability: Mon - Fri, 9:00 AM - 4:00 PM</p>
          <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Edit Profile
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Upcoming Appointments</h2>
          {appointments.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="py-2 px-4 border-b">Patient</th>
                  <th className="py-2 px-4 border-b">Date</th>
                  <th className="py-2 px-4 border-b">Time</th>
                  <th className="py-2 px-4 border-b">Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appt) => (
                  <tr key={appt.id} className="hover:bg-gray-50">
                    <td className="py-2 px-4 border-b">{appt.patient}</td>
                    <td className="py-2 px-4 border-b">{appt.date}</td>
                    <td className="py-2 px-4 border-b">{appt.time}</td>
                    <td className={`py-2 px-4 border-b ${
                      appt.status === 'Confirmed' ? 'text-green-600' : 'text-yellow-600'
                    }`}>
                      {appt.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-500">No upcoming appointments</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default DoctorDashboard;