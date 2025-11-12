import React from "react";

const AppointmentDate = ({ prevStep, nextStep, handleChange, formData }) => {
  
  
  return (
    <div className="bg-white p-6 shadow-2xl rounded-md max-w-2xl mx-auto">
      {/* Sub-heading */}
      <h2 className="text-4xl font-bold mb-8 text-center">
        Appointment Date & Time
      </h2>

      {/* Date Selection */}
      <label htmlFor="appointment-date" className="block font-semibold mb-2 text-2xl">
        Select Date:
      </label>
      <input
        type="date"
        id="appointment-date"
        className="mb-6 w-full border-2 border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:border-[#1C2B48] transition-all duration-300 cursor-pointer"
        value={formData.date}
        onChange={handleChange("date")}
      />

      {/* Time Slot Selection */}
      <label htmlFor="time-slot" className="block font-semibold mb-2 text-2xl">
        Select Time Slot:
      </label>
      <select
        id="time-slot"
        className="mb-6 w-full border-2 border-gray-300 px-4 py-2 rounded-md focus:outline-none transition-all duration-300 hover:border-[#1C2B48] cursor-pointer"
        value={formData.timeSlot}
        onChange={handleChange("timeSlot")}
      >
        <option value="">Select a Time Slot</option>
        <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM</option>
        <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
        <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
        <option value="12:00 PM - 01:00 PM">12:00 PM - 01:00 PM</option>
        <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
        <option value="03:00 PM - 04:00 PM">03:00 PM - 04:00 PM</option>
        <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
      </select>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button
          onClick={prevStep}
          className="bg-grey text-white px-4 py-2 rounded-md font-semibold hover:bg-opacity-90 transition-colors duration-300 cursor-pointer"
        >
          Previous
        </button>
        <button
          onClick={nextStep}
          className="bg-[#1C2B48] text-white px-4 py-2 rounded-md font-semibold hover:bg-opacity-90 transition-colors duration-300 cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AppointmentDate;
