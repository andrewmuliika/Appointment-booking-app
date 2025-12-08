import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import cardiologyImg from "../images/doc1.png";
import dermatologyImg from "../images/Dermatologist.svg";
import pediatricsImg from "../images/Pediatricians.svg";
import orthopedicsImg from "../images/doc2.png";
import neurologyImg from "../images/Neurologist.svg";
import defaultDoctorImg from "../images/doc3.png";

export default function DoctorList() {
  const specialityData = [
    { speciality: "Cardiology", image: cardiologyImg },
    { speciality: "Dermatology", image: dermatologyImg },
    { speciality: "Pediatrics", image: pediatricsImg },
    { speciality: "Orthopedics", image: orthopedicsImg },
    { speciality: "Neurology", image: neurologyImg },
  ];

  const [doctors, setDoctors] = useState([]);
  const [selectedSpeciality, setSelectedSpeciality] = useState("All");
  const [loading, setLoading] = useState(true);

  const specialityImages = {
    Cardiology: cardiologyImg,
    Dermatology: dermatologyImg,
    Pediatrics: pediatricsImg,
    Orthopedics: orthopedicsImg,
    Neurology: neurologyImg,
  };

  const getDoctorImage = (doc) => {
    if (doc?.user?.image) return doc.user.image;

    const specialityKey = (doc?.specialization ?? "").toLowerCase();
    if (specialityKey.includes("cardio")) return specialityImages.Cardiology;
    if (specialityKey.includes("derma")) return specialityImages.Dermatology;
    if (specialityKey.includes("pedia")) return specialityImages.Pediatrics;
    if (specialityKey.includes("ortho")) return specialityImages.Orthopedics;
    if (specialityKey.includes("neuro")) return specialityImages.Neurology;

    return defaultDoctorImg;
  };

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/doctors")
      .then((res) => {
        setDoctors(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error loading doctors:", err);
        setLoading(false);
      });
  }, []);

  const filteredDoctors =
    selectedSpeciality === "All"
      ? doctors
      : doctors.filter(
          (doc) => doc.specialization === selectedSpeciality
        );

  if (loading) {
    return <p className="text-center mt-10">Loading doctors...</p>;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">Find Your Doctor</h1>
        <p className="text-gray-500 mt-2">
          Browse through our trusted doctors and filter by speciality
        </p>
      </div>

      {/* Speciality Filter */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap px-4">
        <button
          onClick={() => setSelectedSpeciality("All")}
          className={`px-5 py-2 rounded-full font-medium transition ${
            selectedSpeciality === "All"
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          All
        </button>

        {specialityData.map((item, i) => (
          <button
            key={i}
            onClick={() => setSelectedSpeciality(item.speciality)}
            className={`flex items-center gap-2 px-5 py-2 rounded-full font-medium transition ${
              selectedSpeciality === item.speciality
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            <img src={item.image} className="w-6 h-6" />
            {item.speciality}
          </button>
        ))}
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
        {filteredDoctors.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full">
            No doctors found.
          </p>
        ) : (
          filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 flex flex-col"
            >
              <img
                src={getDoctorImage(doc)}
                className="w-full h-48 object-cover rounded-xl mb-4"
                alt={doc.user?.name ?? `${doc.specialization} doctor`}
              />

              <h3 className="text-lg font-semibold text-gray-800">
                {doc.user?.name}
              </h3>

              <p className="text-sm text-gray-500">
                {doc.specialization}
              </p>

              <p className="mt-2 text-sm text-gray-600">
                Experience: {doc.experience ?? "N/A"}
              </p>

              <p className="text-sm text-gray-600">
                Fee: <span className="font-medium">{doc.consultation_fee}</span>
              </p>

              <div className="flex items-center mt-2 text-yellow-500">
                {"★".repeat(Math.round(doc.rating ?? 4))}
                <span className="text-gray-400 ml-1">
                  ({doc.rating ?? 4})
                </span>
              </div>

              <Link
                to={`/doctor/${doc.id}`}
                className="mt-4 inline-block bg-blue-600 text-white py-2 px-4 rounded-lg text-center hover:bg-blue-700 transition"
              >
                View Profile
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
