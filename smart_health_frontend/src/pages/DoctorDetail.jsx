import React, { useState, useEffect } from "react";
import axios from "axios";
import api from "../api/api";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


export default function DoctorDetail() {
  const { id } = useParams(); // ✅ doctor ID from URL
  const navigate = useNavigate();
  const { user } = useAuth();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    patient_name: "",
    patient_email: "",
    patient_phone: "",
    appointment_date: "",
    appointment_time: "",
    reason: "",
  });

  // ✅ LOAD THE CORRECT DOCTOR
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/doctors/${id}`)
      .then((res) => {
        const doctorData = res.data.data;
        // Debug: Log doctor structure to understand the data
        console.log('Doctor data:', doctorData);
        setDoctor(doctorData); // backend returns data.data
        setLoading(false);
      })
      .catch(() => {
        setDoctor(null);
        setLoading(false);
      });
  }, [id]);

  // form change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // submit booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Check if user is logged in
      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in to book an appointment. Please log in first.");
        return;
      }

      // Get the correct doctor user ID
      // The doctor object from /api/doctors/{id} has:
      // - doctor.id = Doctor model ID (from doctors table)
      // - doctor.user_id = User ID (from users table) - THIS IS WHAT WE NEED
      // - doctor.user.id = Also the User ID
      const doctorUserId = doctor.user_id || doctor.user?.id;
      
      if (!doctorUserId) {
        alert("Error: Could not determine doctor ID. Please try again.");
        console.error("Doctor object structure:", doctor);
        return;
      }

      const payload = {
        ...formData,
        doctor_id: doctorUserId, // Use the User ID, not the Doctor model ID
        status: "pending"
      };
      
      console.log("Booking payload:", payload);

      // Use api instance which automatically includes the token via interceptor
      await api.post("/appointments", payload);

      // Redirect to patient dashboard after successful booking
      // Check user role to redirect to appropriate dashboard
      if (user && user.role === "patient") {
        navigate("/patient/dashboard");
      } else {
        // If user role is not patient, redirect to general dashboard
        navigate("/dashboard");
      }
    } catch (error) {
      console.error(error);
      if (error.response?.status === 401) {
        alert("Your session has expired. Please log in again.");
      } else {
        alert(error.response?.data?.message || "Failed to book appointment. Please try again.");
      }
    }
  };

  if (loading) return <p className="text-center p-6">Loading doctor...</p>;
  if (!doctor) return <p className="text-center p-6 text-red-500">Doctor not found</p>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{doctor.name}</h2>

      <p className="mb-2 text-gray-700">
        Specialization: {doctor.specialization}
      </p>

      <p className="mb-4 text-gray-700">
        Consultation Fee: {doctor.consultation_fee}
      </p>

      {/* Booking Form */}
      <form onSubmit={handleSubmit} className="space-y-4 border p-4 rounded-lg">

        <label className="flex flex-col">
          <span>Your Name</span>
          <input
            name="patient_name"
            value={formData.patient_name}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
        </label>

        <label className="flex flex-col">
          <span>Email</span>
          <input
            type="email"
            name="patient_email"
            value={formData.patient_email}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
        </label>

        <label className="flex flex-col">
          <span>Phone</span>
          <input
            name="patient_phone"
            value={formData.patient_phone}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
        </label>

        {/* Visible doctor name */}
        <label className="flex flex-col">
          <span>Doctor</span>
          <input
            value={doctor.name}
            disabled
            className="mt-1 p-2 border rounded bg-gray-100"
          />
        </label>

        {/* Hidden correct doctor ID */}
        <input type="hidden" name="doctor_id" value={doctor.id} />

        <label className="flex flex-col">
          <span>Date</span>
          <input
            type="date"
            name="appointment_date"
            value={formData.appointment_date}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
        </label>

        <label className="flex flex-col">
          <span>Time</span>
          <input
            type="time"
            name="appointment_time"
            value={formData.appointment_time}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
        </label>

        <label className="flex flex-col">
          <span>Reason (optional)</span>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            className="border p-2 rounded"
          />
        </label>

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded w-full"
        >
          Book Appointment
        </button>
      </form>
    </div>
  );
} 