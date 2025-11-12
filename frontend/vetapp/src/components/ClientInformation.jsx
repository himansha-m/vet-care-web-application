import React, { useEffect, useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import PetApi from "../api/PetApi";

const ClientInformation = ({ nextStep, handleChange, formData }) => {
  const { account } = useContext(UserContext);
  const [pets, setPets] = useState([]);

  useEffect(() => {
    const getPetbyUserID = async (userID) => {
      try {
        const response = await PetApi.getUserPets(userID);
        console.log('User Pet Response:', response.data);
        
        if (Array.isArray(response.data)) {
          setPets(response.data);
        } else {
          setPets([]);
        }
      } catch (error) {
        console.error('Error fetching pets:', error);
        setPets([]);
      }
    };

    if (account && account.id) {
      getPetbyUserID(account.id);
    }
  }, [account]);

  return (
    <div className="bg-white p-6 shadow-2xl rounded-md max-w-2xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-center">
        Appointment Preferences
      </h2>

      {/* Pet Selection Dropdown */}
      <label htmlFor="pet-select"  className="block font-semibold mb-2 text-2xl">Select Your Pet:</label>
      <select
        id="pet-select"
        className="mb-6 w-full border-2 border-black px-4 py-2 rounded-md focus:outline-none transition-all duration-300 hover:border-superblue hover:bg-white hover:text-superblue cursor-pointer"
        value={formData.petID}
        onChange={handleChange("petID")}
      >
        <option value="">Select a Pet</option>
        {pets.length > 0 ? (
          pets.map((pet) => (
            <option key={pet.id} value={pet.id}>
              {pet.name} ({pet.breed}) {/* Use breed instead of species if applicable */}
            </option>
          ))
        ) : (
          <option value="">No pets available</option>
        )}
      </select>

      {/* Appointment Type Dropdown */}
      <label htmlFor="appointment-type-select" className="block font-semibold mb-2 text-2xl">Appointment Type:</label>
      <select
        id="appointment-type-select"
        className="mb-6 w-full border-2 border-black px-4 py-2 rounded-md focus:outline-none transition-all duration-300 hover:border-superblue hover:bg-white hover:text-superblue cursor-pointer"
        value={formData.appointmentType}
        onChange={handleChange("appointmentType")}
      >
        <option value="">Select an Appointment Type</option>
        <option value="Consultations">Consultations</option>
        <option value="Vaccinations">Vaccinations</option>
        <option value="Dental Care">Dental Care</option>
        <option value="Diagnostics">Diagnostics</option>
        <option value="Flea and Tick Control">Flea and Tick Control</option>
        <option value="Microchip">Microchip</option>
        <option value="Surgery">Surgery</option>
        <option value="Desexing">Desexing</option>
        <option value="Prescription Diets and Medications">Prescription Diets and Medications</option>
        <option value="Behavioral Training">Behavioral Training</option>
        <option value="Boarding and Daycare">Boarding and Daycare</option>
        <option value="Rehabilitation and Physical Therapy">Rehabilitation and Physical Therapy</option>
        <option value="Breeding and Pregnancy Care">Breeding and Pregnancy Care</option>
        <option value="Ophthalmology">Ophthalmology</option>
        <option value="End-of-Life Care">End-of-Life Care</option>
      </select>

      {/* Veterinarian Preference Dropdown */}
      <label htmlFor="vet-preference-select" className="block font-semibold mb-2 text-2xl">Vet Preference:</label>
      <select
        id="vet-preference-select"
        className="mb-6 w-full border-2 border-black px-4 py-2 rounded-md focus:outline-none transition-all duration-300 hover:border-superblue hover:bg-white hover:text-superblue cursor-pointer"
        value={formData.vetPreference}
        onChange={handleChange("vetPreference")}
      >
        <option value="No Preference">No Preference</option>
        <option value="Dr. Emily Harrison">Dr. Emily Harrison</option>
        <option value="Dr. Jacob Matthews">Dr. Jacob Matthews</option>
        <option value="Dr. Olivia Thompson">Dr. Olivia Thompson</option>
        <option value="Dr. Ethan Sullivan">Dr. Ethan Sullivan</option>
        <option value="Dr. Sarah Reynolds">Dr. Sarah Reynolds</option>
      </select>

      {/* Navigation button */}
      <button
        onClick={nextStep}
        className="bg-superblue text-white w-full px-4 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-colors duration-300 cursor-pointer"
      >
        Next
      </button>
    </div>
  );
};

export default ClientInformation;