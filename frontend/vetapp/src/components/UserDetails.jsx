import React from "react";

const UserDetails = ({ prevStep, handleChange, formData, handleSubmit }) => {
  return (
    <div className="bg-white p-6 shadow-2xl rounded-md max-w-2xl mx-auto">
      {/* Display selected date and time slot */}
      <div className="mb-6 bg-lightgrey p-4 rounded-lg flex justify-between items-center">
        <div>
          <p className="font-semibold text-xl">
            {formData.date}, {formData.timeSlot}
          </p>
        </div>
        <button
          onClick={prevStep}
          className="bg-superblue text-white px-4 py-2 rounded-md font-semibold hover:bg-opacity-90 transition-colors duration-300 cursor-pointer"
        >
          Edit
        </button>
      </div>

      {/* Sub-heading */}
      <h2 className="text-4xl font-bold mb-8 text-center">Personal Details</h2>

      {/* First Name */}
      <label htmlFor="first-name" className="block font-semibold mb-2 text-2xl">First Name:</label>
      <input
        id="first-name"
        type="text"
        className="mb-6 w-full border-2 border-black px-4 py-2 rounded-md focus:outline-none transition-all duration-300"
        value={formData.firstName}
        onChange={handleChange("firstName")}
        placeholder="Enter your first name"
      />

      {/* Last Name */}
      <label htmlFor="last-name" className="block font-semibold mb-2 text-2xl">Last Name:</label>
      <input
        id="last-name"
        type="text"
        className="mb-6 w-full border-2 border-black px-4 py-2 rounded-md focus:outline-none transition-all duration-300"
        value={formData.lastName}
        onChange={handleChange("lastName")}
        placeholder="Enter your last name"
      />

      {/* Email */}
      <label htmlFor="email" className="block font-semibold mb-2 text-2xl">
        Email Address:
      </label>
      <input
        id="email"
        type="email"
        className="mb-6 w-full border-2 border-black px-4 py-2 rounded-md focus:outline-none transition-all duration-300"
        value={formData.email}
        onChange={handleChange("email")}
        placeholder="Enter your email"
      />

      {/* Phone Number */}
      <label htmlFor="phone-number" className="block font-semibold mb-2 text-2xl">Phone Number:</label>
      <input
        id="phone-number"
        type="tel"
        className="mb-6 w-full border-2 border-black px-4 py-2 rounded-md focus:outline-none transition-all duration-300"
        value={formData.phone}
        onChange={handleChange("phone")}
        placeholder="Enter your phone number"
      />

      {/* Pet's Name */}
      <label htmlFor="pet-name" className="block font-semibold mb-2 text-2xl">Pet's Name:</label>
      <input
        id="pet-name"
        type="text"
        className="mb-6 w-full border-2 border-black px-4 py-2 rounded-md focus:outline-none transition-all duration-300"
        value={formData.petName}
        onChange={handleChange("petName")}
        placeholder="Enter your pet's name"
      />

      {/* Reason for Appointment */}
      <label htmlFor="reason" className="block font-semibold mb-2 text-2xl">
        Reason for Appointment:
      </label>
      <textarea
        id="reason"
        className="mb-6 w-full border-2 border-black px-4 py-2 rounded-md focus:outline-none transition-all duration-300"
        value={formData.reason}
        onChange={handleChange("reason")}
        placeholder="Please briefly explain the reason for the appointment"
        rows="4"
      />

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button
          onClick={prevStep}
          className="bg-grey text-white px-4 py-2 rounded-md font-semibold hover:bg-opacity-90 transition-colors duration-300 cursor-pointer"
        >
          Previous
        </button>
        <button
          onClick={handleSubmit}
          className="bg-superblue text-white px-4 py-2 rounded-md font-semibold hover:bg-opacity-90 transition-colors duration-300 cursor-pointer"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default UserDetails;
