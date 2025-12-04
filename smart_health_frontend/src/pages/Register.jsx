import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    passwordConfirm: "",
    phone: "",
    role: "patient",
    specialization: "",
    license_number: "",
    hospital_affiliation: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(`🔄 FORM CHANGE - ${name}:`, value);
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("🎯 FORM SUBMISSION STARTED");
    setError("");
    setSuccess("");
    
    if (loading) return;
    
    const { name, email, password, passwordConfirm, phone, role, specialization, license_number, hospital_affiliation } = formData;

    // Debug: Check what role we have
    console.log("🔍 CURRENT FORM STATE:");
    console.log("  - Role:", role);
    console.log("  - Name:", name);
    console.log("  - Email:", email);
    console.log("  - Phone:", phone);
    console.log("  - Specialization:", specialization);
    console.log("  - License:", license_number);

    // Validation
    if (password !== passwordConfirm) {
      console.log("❌ PASSWORD MISMATCH");
      setError("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      console.log("❌ PASSWORD TOO SHORT");
      setError("Password must be at least 8 characters");
      return;
    }

    // Doctor-specific validation
    if (role === 'doctor') {
      console.log("👨‍⚕️ DOCTOR VALIDATION CHECK");
      if (!specialization.trim()) {
        console.log("❌ MISSING SPECIALIZATION");
        setError("Specialization is required for doctors");
        return;
      }
      if (!license_number.trim()) {
        console.log("❌ MISSING LICENSE NUMBER");
        setError("License number is required for doctors");
        return;
      }
    }

    setLoading(true);
    console.log("⏳ SENDING REQUEST TO BACKEND...");

    try {
      // Prepare data for API
      const requestData = {
        name: name.trim(),
        email: email.trim(),
        password,
        password_confirmation: passwordConfirm,
        phone: phone.trim(),
        role,
      };

      // Add doctor-specific fields only if role is doctor
      if (role === 'doctor') {
        requestData.specialization = specialization.trim();
        requestData.license_number = license_number.trim();
        requestData.hospital_affiliation = hospital_affiliation.trim();
      }

      console.log("📤 REQUEST PAYLOAD TO BACKEND:");
      console.log(JSON.stringify(requestData, null, 2));

      const response = await fetch("http://localhost:8000/api/register", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      console.log("📥 RAW RESPONSE STATUS:", response.status);
      console.log("📥 RESPONSE OK:", response.ok);

      const data = await response.json();
      console.log("📥 FULL BACKEND RESPONSE:");
      console.log(JSON.stringify(data, null, 2));

      if (!response.ok) {
        console.log("❌ BACKEND VALIDATION FAILED");
        if (data.errors) {
          console.log("🚨 VALIDATION ERRORS:", data.errors);
          const errorMessages = Object.values(data.errors).flat().join(", ");
          setError(errorMessages);
        } else {
          console.log("🚨 UNKNOWN ERROR:", data.message);
          setError(data.message || "Registration failed");
        }
        setLoading(false);
        return;
      }

      console.log("✅ REGISTRATION SUCCESSFUL!");
      console.log("✅ USER CREATED WITH ROLE:", data.data?.role);
      setSuccess("Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
      
    } catch (err) {
      console.error("💥 NETWORK ERROR:", err);
      setError("Network error: Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 shadow-lg rounded-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Register</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            <strong>Error:</strong> {error}
          </div>
        )}
        
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={loading}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={loading}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
            <input
              type="password"
              name="password"
              placeholder="Minimum 8 characters"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={loading}
              minLength={8}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password *</label>
            <input
              type="password"
              name="passwordConfirm"
              placeholder="Confirm your password"
              value={formData.passwordConfirm}
              onChange={handleChange}
              required
              disabled={loading}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
            <input
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
              disabled={loading}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              disabled={loading}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:bg-gray-100"
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="admin">admin</option>
              <option value="receptionist">Receptionist</option>
            </select>
          </div>

          {/* Doctor-specific fields - only show when role is doctor */}
          {formData.role === 'doctor' && (
            <>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-800 mb-3">Doctor Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-blue-700 mb-1">Specialization *</label>
                    <input
                      type="text"
                      name="specialization"
                      placeholder="e.g., Cardiologist, Dermatologist"
                      value={formData.specialization}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:bg-blue-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-700 mb-1">License Number *</label>
                    <input
                      type="text"
                      name="license_number"
                      placeholder="e.g., MED-12345"
                      value={formData.license_number}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:bg-blue-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-700 mb-1">Hospital Affiliation</label>
                    <input
                      type="text"
                      name="hospital_affiliation"
                      placeholder="e.g., City General Hospital"
                      value={formData.hospital_affiliation}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent disabled:bg-blue-100"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-medium transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed text-gray-200"
                : "bg-green-600 hover:bg-green-700 text-white"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Registering...
              </span>
            ) : (
              "Register"
            )}
          </button>
        </form>

        <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-xs text-yellow-800 text-center">
            <strong>Debug Info:</strong> Open browser console (F12) to see detailed registration process
          </p>
        </div>

        <p className="text-sm text-gray-600 mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}