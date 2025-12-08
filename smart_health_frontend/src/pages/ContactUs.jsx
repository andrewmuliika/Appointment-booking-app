import React, { useState } from "react";
import api from "../api/api";
import contactImage from "../images/contact_image.jfif";

export default function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email";
    }
    if (!form.subject.trim()) nextErrors.subject = "Subject is required";
    if (!form.message.trim()) nextErrors.message = "Message is required";
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setStatus(null);
    if (Object.keys(validationErrors).length) return;

    setLoading(true);
    try {
      const res = await api.post("/contact", form);
      if (res?.data?.success) {
        setStatus({ type: "success", message: res.data.message ?? "Message sent successfully. We'll be in touch soon." });
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: res?.data?.message ?? "We could not send your message. Please try again.",
        });
      }
    } catch (err) {
      console.error("Contact submit error:", err?.message);
      setStatus({
        type: "error",
        message: err?.response?.data?.message ?? "We could not send your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
          <div>
            <p className="text-sm font-semibold text-blue-600 mb-2">Contact Us</p>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">We’re here to help</h1>
            <p className="text-gray-600 leading-relaxed">
              Reach out for appointments, support, or general inquiries. Our care team responds quickly
              during business hours.
            </p>
            <div className="mt-6 space-y-3 text-gray-700">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-gray-900">Phone:</span>
                <a className="text-blue-600 hover:underline" href="tel:+1234567890">+1 (234) 567-890</a>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-gray-900">Email:</span>
                <a className="text-blue-600 hover:underline" href="mailto:care@smarthealth.com">care@smarthealth.com</a>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold text-gray-900">Address:</span>
                <span>123 Wellness Ave, Suite 200, Kampala</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold text-gray-900">Hours:</span>
                <span>Mon - Sat, 8:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
          <div className="w-full">
            <img
              src={contactImage}
              alt="Contact our clinic"
              className="w-full h-72 object-cover rounded-2xl shadow-md"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Send us a message</h2>
            <p className="text-sm text-gray-500 mb-6">
              For appointment requests, billing questions, or medical record assistance.
            </p>

            {status && (
              <div
                className={`mb-4 rounded border px-3 py-2 text-sm ${
                  status.type === "success"
                    ? "bg-green-50 border-green-200 text-green-700"
                    : "bg-blue-50 border-blue-200 text-blue-700"
                }`}
              >
                {status.message}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.name ? "border-red-400" : "border-gray-200"
                  }`}
                  placeholder="Your full name"
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? "border-red-400" : "border-gray-200"
                  }`}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.subject ? "border-red-400" : "border-gray-200"
                  }`}
                  placeholder="How can we help?"
                />
                {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.message ? "border-red-400" : "border-gray-200"
                  }`}
                  placeholder="Add details about your request"
                />
                {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Visit our clinic</h3>
              <p className="text-sm text-gray-600 mb-4">
                Located centrally with easy parking and public transport access.
              </p>
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">
                {/* Replace src with your Google Maps embed URL when ready */}
                <span>Google Maps embed placeholder</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Quick links</h3>
              <ul className="text-sm text-blue-600 space-y-2">
                <li>
                  <a href="/book" className="hover:underline">Book an appointment</a>
                </li>
                <li>
                  <a href="/doctors" className="hover:underline">Browse doctors</a>
                </li>
                <li>
                  <a href="/login" className="hover:underline">Patient login</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

