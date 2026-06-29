"use client";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Link from "next/link";

const DoctorLoginForm = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api2/doctors/login", { 
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData), 
      });

      if (res.ok) {
        toast.success("Login successful");
        window.location.href = "/doctorProfile";
      } else {
        const errorData = await res.json();
        toast.error(errorData.error || "Login failed");
      }
    } catch (error) {
      toast.error("An error occurred during login");
    }
  };

  return (
    /* 1. Added pt-24 pb-12 padding to prevent clipping beneath sticky navbar components
       2. Changed alignment behavior to gracefully cascade from mobile-first to desktop center
    */
    <div className="flex items-start sm:items-center justify-center min-h-screen bg-blue-100 pt-24 pb-12 px-4">
      <div className="w-full max-w-md p-6 sm:p-8 bg-white shadow-lg rounded-xl transition-transform duration-300 hover:shadow-xl">
        <h1 className="text-3xl font-bold text-primary mb-2">Welcome back</h1>
        <p className="text-gray-500 mb-6">Log in as a Doctor below.</p>

        <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} />

        <form onSubmit={handleLoginSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-text font-medium text-sm mb-2">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={loginData.email}
              onChange={handleLoginChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-200 hover:bg-gray-50 text-gray-700"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-text font-medium text-sm mb-2">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={loginData.password}
              onChange={handleLoginChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-200 hover:bg-gray-50 text-gray-700"
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Action Row: Reconfigured to a flex block stack on mobile viewports for clean spacing */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 bg-primary text-white font-medium rounded-md transition-colors duration-200 hover:bg-secondary active:scale-95 shadow-md"
            >
              Login
            </button>
            <Link 
              href="/choice/doctorSignup" 
              className="text-primary hover:underline text-sm text-center sm:text-left transition-all font-medium"
            >
              Don&apos;t have an account? Sign up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DoctorLoginForm;