import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch services - if it fails, just show error in services section
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/services');
        if (!response.ok) {
          throw new Error('Failed to fetch services');
        }
        const data = await response.json();
        setServices(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const getServiceIcon = (serviceName) => {
    const name = serviceName.toLowerCase();
    if (name.includes('cardiac') || name.includes('heart')) return '❤️';
    if (name.includes('skin') || name.includes('dermat')) return '✨';
    if (name.includes('child') || name.includes('pediatr')) return '👶';
    if (name.includes('bone') || name.includes('ortho')) return '🦴';
    if (name.includes('neuro') || name.includes('brain')) return '🧠';
    return '🩺';
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section - EXACTLY AS BEFORE */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-24 px-6 text-center md:text-left md:px-20">
        <div className="max-w-4xl mx-auto md:flex md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Welcome to <span className="text-yellow-300">Smart Health Clinic</span>
            </h1>
            <p className="text-lg md:text-xl mb-6 text-gray-100">
              Book appointments quickly, see available slots, and manage your bookings effortlessly.
            </p>
            <Link
              to="/register"
              className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 hover:scale-105 transform transition duration-300"
            >
              Book an Appointment
            </Link>
          </div>
          <div className="mt-10 md:mt-0 md:w-1/2">
            <img
              src="/images/doctor-hero.png"
              alt="Doctor Illustration"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Services Section - Only shows error message if fetch fails */}
      <section className="max-w-6xl mx-auto py-20 px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Medical Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive healthcare services provided by our team of specialist doctors
          </p>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="text-gray-600">Loading services...</div>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <div className="text-red-600 bg-red-50 p-4 rounded-lg max-w-md mx-auto">
              Failed to load services: {error}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div 
                key={service.id}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-indigo-200 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                    {getServiceIcon(service.name)}
                  </div>
                  <span className="bg-indigo-100 text-indigo-800 text-sm font-semibold px-3 py-1 rounded-full">
                    ${service.price}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                  {service.name}
                </h3>
                
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>⏱️ {service.duration_minutes} min</span>
                  <span className="text-indigo-600 font-medium">
                    Learn More →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Features Section - EXACTLY AS BEFORE */}
      <section className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl p-6 shadow hover:shadow-2xl transition cursor-pointer">
          <h3 className="text-xl font-semibold mb-2">Trusted Doctors</h3>
          <p className="text-gray-600">
            Experienced and verified clinicians ready to provide the best care.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow hover:shadow-2xl transition cursor-pointer">
          <h3 className="text-xl font-semibold mb-2">Quick Booking</h3>
          <p className="text-gray-600">
            Choose date, time and confirm appointments within seconds.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow hover:shadow-2xl transition cursor-pointer">
          <h3 className="text-xl font-semibold mb-2">Reminders</h3>
          <p className="text-gray-600">
            Automatic notifications ensure you never miss an appointment.
          </p>
        </div>
      </section>

      {/* Stats Section - EXACTLY AS BEFORE */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <h2 className="text-3xl font-bold text-indigo-600">20+</h2>
            <p className="text-gray-600 mt-2">Trusted Doctors</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-indigo-600">2000+</h2>
            <p className="text-gray-600 mt-2">Happy Patients</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-indigo-600">100%</h2>
            <p className="text-gray-600 mt-2">Satisfied Appointments</p>
          </div>
        </div>
      </section>
    </div>
  );
}