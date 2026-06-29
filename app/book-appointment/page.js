"use client";
import { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { registerLocale } from 'react-datepicker';
import enGB from 'date-fns/locale/en-GB'; 

registerLocale('en-GB', enGB);

export default function AppointmentBooking() {
  const [formData, setFormData] = useState({
    doctor: '',
    date: null, 
    time: '',
    appointmentType: 'chamber',
    additionalDetails: ''
  });

  const [doctors, setDoctors] = useState([]);  
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch("/api2/doctors/finddoctor"); 
        const data = await response.json();
        setDoctors(data.doctors);  
      } catch (error) {
        console.error('Error fetching doctors:', error);
      }
    };

    fetchDoctors();  
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDateChange = (date) => {
    setFormData({
      ...formData,
      date: date,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const formattedData = {
      doctorId: formData.doctor,  
      appointmentDate: formData.date,
      appointmentTime: formData.time,
      appointmentType: formData.appointmentType,
      additionalDetails: formData.additionalDetails
    };

    try {
      const response = await fetch("/api2/appointments/books", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedData),  
      });

      const result = await response.json();

      if (response.ok) {
        setSuccessMessage('Appointment booked successfully');
      } else {
        setError(result.message || 'An error occurred');
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      setError('An error occurred while booking the appointment.');
    }
  };

  return (
    /* 1. Replaced 'items-center' with 'items-start md:items-center'
      2. Added 'pt-24 pb-12' padding to safely push the form below any sticky navbar 
    */
    <div className="flex flex-col md:flex-row items-start md:items-center justify-evenly min-h-screen bg-white pt-24 pb-12 px-4 sm:px-6">
      
      {/* Left side form */}
      {/* Adjusted responsiveness sizing from w-2/6 to more flexible dimensions */}
      <div className="w-full md:w-5/12 lg:w-4/12 p-6 md:p-8 bg-white shadow-2xl rounded-lg mx-auto md:mx-0">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-primary">Book an Appointment</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Doctor Selection */}
          <div>
            <label htmlFor="doctor" className="block text-sm font-medium text-gray-700">Select Doctor</label>
            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              required
              className="w-full mt-2 p-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            >
              <option value="" disabled>Select a doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.fullName}
                </option>
              ))}
            </select>
          </div>

          {/* Appointment Type */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Appointment Type</h3>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center">
                <input
                  id="doctorsChamber"
                  name="appointmentType"
                  type="radio"
                  value="chamber"
                  checked={formData.appointmentType === "chamber"}
                  onChange={handleChange}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300"
                />
                <label htmlFor="doctorsChamber" className="ml-2 block text-sm font-medium text-gray-700">
                  Doctor&apos;s Chamber
                </label>
              </div>
              <div className="flex items-center">
                <input
                  id="onlineMeeting"
                  name="appointmentType"
                  type="radio"
                  value="online"
                  checked={formData.appointmentType === "online"}
                  onChange={handleChange}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300"
                />
                <label htmlFor="onlineMeeting" className="ml-2 block text-sm font-medium text-gray-700">
                  Online Meeting
                </label>
              </div>
            </div>
          </div>

          {/* Appointment Date and Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Appointment Date */}
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">Appointment Date</label>
              {/* Wrapped in custom class 'custom-datepicker' to enforce matching styles */}
              <div className="custom-datepicker w-full">
                <DatePicker
                  selected={formData.date}
                  onChange={handleDateChange}
                  dateFormat="dd/MM/yyyy"
                  locale="en-GB"
                  minDate={new Date()}
                  className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                  placeholderText="Select a date"
                />
              </div>
            </div>

            {/* Appointment Time */}
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">Appointment Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          {/* Additional Details */}
          <div>
            <label htmlFor="additionalDetails" className="block text-sm font-medium text-gray-700">Additional Details</label>
            <textarea
              name="additionalDetails"
              value={formData.additionalDetails}
              onChange={handleChange}
              rows="3"
              className="w-full mt-2 p-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              placeholder="Provide any additional information (optional)"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center pt-2">
            <button
              type="submit"
              className="w-full py-3 px-4 bg-primary text-white font-semibold rounded-md shadow-sm hover:bg-secondary focus:ring-2 focus:ring-offset-2 focus:ring-primary transition duration-200"
            >
              Book Appointment
            </button>
          </div>
        </form>

        {successMessage && <p className="text-green-600 mt-4 text-sm font-medium">{successMessage}</p>}
        {error && <p className="text-red-600 mt-4 text-sm font-medium">{error}</p>}
      </div>

      {/* Right side video */}
      {/* Changed 'h-screen' to a responsive layout matching the form element 
        and stripped away 'mt-20' to prevent offset pushing.
      */}
      <div className="w-full md:w-5/12 lg:w-6/12 h-[500px] lg:h-[500px] lg:mt-[-100px] relative hidden md:block rounded-lg overflow-hidden shadow-lg">
        <video
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/booking.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Global Style Override for React Datepicker to make it match full width wrapper widths */}
      <style jsx global>{`
        .custom-datepicker .react-datepicker-wrapper {
          width: 100% !important;
        }
      `}</style>
    </div>
  );
}