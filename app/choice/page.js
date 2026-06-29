"use client";
import { useState } from "react";
import { FaUserMd, FaUser } from "react-icons/fa";
import Link from "next/link";

export default function ChoicePage() {
  const [selected, setSelected] = useState("");

  const handleSelection = (option) => {
    setSelected(option);
  };

  return (
    /* Added pt-24 to prevent layout clipping underneath sticky navigation headers */
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 to-blue-100 flex flex-col items-center justify-center p-6 pt-24 pb-12">
      <h1 className="text-3xl sm:text-5xl font-extrabold text-primary mb-10 text-center tracking-tight">
        Choose Account Type
      </h1>

      <div className="flex flex-col md:flex-row items-stretch justify-center gap-8 w-full max-w-4xl mb-12">
        {/* Doctor Card */}
        <div
          onClick={() => handleSelection("doctor")}
          /* Removed 'lg:h-96' fixed height restriction and replaced width rules with responsive flex layouts */
          className={`border-4 rounded-2xl p-8 sm:p-10 flex flex-col items-center justify-between cursor-pointer transition-all duration-300 w-full md:w-1/2 shadow-lg hover:shadow-2xl transform hover:scale-105 relative ${
            selected === "doctor"
              ? "border-primary bg-white"
              : "border-gray-300 bg-gray-50/70"
          }`}
        >
          {selected === "doctor" && (
            <div className="absolute top-4 right-4 text-2xl animate-bounce">✔️</div>
          )}
          
          <div className="flex flex-col items-center w-full">
            {/* Swapped broken inline object sizes with pure Tailwind classes */}
            <FaUserMd className="text-primary mb-4 text-6xl sm:text-7xl" />
            <h2 className="text-2xl font-bold text-text mb-2">Doctor</h2>
            <p className="text-sm text-gray-500 text-center mb-6">Access medical portals and manage diagnostics.</p>
          </div>

          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Link href="/choice/doctorLogin" passHref className="w-full">
              <button className="bg-primary text-white py-3 px-6 rounded-xl font-medium w-full hover:bg-blue-600 active:scale-95 transition-all shadow-md">
                Login as Doctor
              </button>
            </Link>
            <Link href="/choice/doctorSignup" passHref className="w-full">
              <button className="bg-secondary text-white py-3 px-6 rounded-xl font-medium w-full hover:bg-green-600 active:scale-95 transition-all shadow-md">
                Signup as Doctor
              </button>
            </Link>
          </div>
        </div>

        {/* Patient Card */}
        <div
          onClick={() => handleSelection("patient")}
          className={`border-4 rounded-2xl p-8 sm:p-10 flex flex-col items-center justify-between cursor-pointer transition-all duration-300 w-full md:w-1/2 shadow-lg hover:shadow-2xl transform hover:scale-105 relative ${
            selected === "patient"
              ? "border-primary bg-white"
              : "border-gray-300 bg-gray-50/70"
          }`}
        >
          {selected === "patient" && (
            <div className="absolute top-4 right-4 text-2xl animate-bounce">✔️</div>
          )}
          
          <div className="flex flex-col items-center w-full">
            {/* Swapped broken inline object sizes with pure Tailwind classes */}
            <FaUser className="text-primary mb-4 text-6xl sm:text-7xl" />
            <h2 className="text-2xl font-bold text-text mb-2">Patient</h2>
            <p className="text-sm text-gray-500 text-center mb-6">Schedule care routines and coordinate visits.</p>
          </div>

          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Link href="/choice/patientLogin" passHref className="w-full">
              <button className="bg-primary text-white py-3 px-6 rounded-xl font-medium w-full hover:bg-blue-600 active:scale-95 transition-all shadow-md">
                Login as Patient
              </button>
            </Link>
            <Link href="/choice/patientSignup" passHref className="w-full">
              <button className="bg-secondary text-white py-3 px-6 rounded-xl font-medium w-full hover:bg-green-600 active:scale-95 transition-all shadow-md">
                Signup as Patient
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Greeting Indicator */}
      <div className="text-center min-h-[4rem]">
        <p className="text-xl sm:text-2xl font-semibold text-text transition-all duration-200">
          {selected === "doctor"
            ? "Welcome back, Doctor!"
            : selected === "patient"
            ? "Welcome, Patient!"
            : "Hello there!"}
        </p>
        <p className="text-sm text-gray-500 mt-1">Please select an profile category to enter.</p>
      </div>
    </div>
  );
}