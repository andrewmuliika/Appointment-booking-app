import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PatientDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch patient appointments - refresh when user changes or component mounts
  useEffect(() => {
    if (user && user.role === "patient") {
      fetchAppointments();
    }
  }, [user]);

  // Also refresh when the component is mounted/remounted (e.g., after navigation)
  useEffect(() => {
    if (user && user.role === "patient") {
      fetchAppointments();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("token");

      if (!token) {
        setError("No authentication token found. Please log in again.");
        return;
      }

      const response = await fetch(
        `http://localhost:8000/api/patients/${user.id}/appointments`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        setError("Unauthorized. Please log in again.");
        return;
      }

      const data = await response.json();

      if (data.success) {
        // Debug: Log the raw data to see what we're getting
        console.log("Raw appointments data:", data.data);
        
        // Make sure each appointment has a doctor object
        const formattedAppointments = data.data.map((appt) => {
          // Debug: Log each appointment to see doctor data
          console.log("Appointment:", appt.id, "Doctor data:", appt.doctor);
          
          return {
            ...appt,
            doctor: appt.doctor || { name: "Dr. Unknown" },
          };
        });

        console.log("Formatted appointments:", formattedAppointments);
        setAppointments(formattedAppointments);
      } else {
        setAppointments([]);
        setError(data.message || "No appointments found");
      }
    } catch (err) {
      console.error("Failed to fetch appointments:", err);
      setAppointments([]);
      setError("Failed to fetch appointments. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem("token");
    navigate("/login");
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      case "cancelled":
        return "text-red-600";
      default:
        return "text-blue-600";
    }
  };

  // Redirect if not logged in
  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);
  return ( <div className="flex min-h-screen bg-gray-100"> {/* Sidebar */} <aside className="w-64 bg-white shadow-md p-6"> <h2 className="text-2xl font-semibold mb-6">Patient Menu</h2> <nav className="flex flex-col gap-4 text-gray-700"> <a href="#" className="hover:text-blue-600">Dashboard</a> <a href="#" className="hover:text-blue-600">Appointments</a> <a href="#" className="hover:text-blue-600">Profile Settings</a> <button onClick={handleLogout} className="text-red-500 hover:text-red-600 text-left" > Logout </button> </nav> </aside>
      {/* Main Content */}
      <main className="flex-1 p-10">
        <div className="bg-white p-6 rounded-2xl shadow mb-6">
          <h1 className="text-3xl font-semibold mb-2">
            Welcome, {user?.name || "Patient"}!
          </h1>
          <p className="text-gray-600">Email: {user?.email || "-"}</p>
          <p className="text-gray-600">Phone: {user?.phone || "-"}</p>
          <p className="text-gray-600">Role: {user?.role || "-"}</p>
        </div>

        {/* Appointments */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Upcoming Appointments</h2>

          {loading ? (
            <div className="text-center py-8 text-lg">Loading appointments...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-600">{error}</div>
          ) : appointments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No appointments found
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="py-2 px-4 border-b">Doctor</th>
                  <th className="py-2 px-4 border-b">Date</th>
                  <th className="py-2 px-4 border-b">Time</th>
                  <th className="py-2 px-4 border-b">Reason</th>
                  <th className="py-2 px-4 border-b">Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appt) => {
                  // Debug: Log appointment data
                  if (!appt.doctor || !appt.doctor.name) {
                    console.warn("Appointment missing doctor data:", appt);
                  }
                  
                  // Get doctor name with better fallback handling
                  const doctorName = appt.doctor?.name || 
                                   (appt.doctor_id ? `Doctor ID: ${appt.doctor_id}` : "Unknown Doctor");
                  
                  return (
                    <tr key={appt.id} className="hover:bg-gray-50">
                      <td className="py-2 px-4 border-b">{doctorName}</td>
                      <td className="py-2 px-4 border-b">{formatDate(appt.appointment_date)}</td>
                      <td className="py-2 px-4 border-b">{appt.appointment_time || "-"}</td>
                      <td className="py-2 px-4 border-b">{appt.reason || "General Consultation"}</td>
                      <td className={`py-2 px-4 border-b font-medium ${getStatusColor(appt.status)}`}>
                        {appt.status ? appt.status.charAt(0).toUpperCase() + appt.status.slice(1) : "Pending"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;
