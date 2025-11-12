import React, { useState, useContext } from "react";
import AppointmentApi from '../api/AppointmentApi';
import ClientInformation from "./ClientInformation";
import AppointmentDate from "./AppointmentDate";
import UserDetails from "./UserDetails";
import { UserContext } from "../context/UserContext";
import PetApi from "../api/PetApi";
const AppointmentForm = () => {
  const { account } = useContext(UserContext);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    pet: null,
    petID: "",
    appointmentType: "",
    vetPreference: "",
    date: "",
    timeSlot: "",
    email: "",
    phone: "",
    firstName: "",
    lastName: "",
    reason: "",
  });
  const [errors, setErrors] = useState("");

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleChange = (input) => (e) => {
    setFormData({ ...formData, [input]: e.target.value });
  };

  const validateForm = () => {
    const requiredFields = [
      "petID", "appointmentType", "vetPreference",
      "date", "timeSlot", "email", "phone",
      "firstName", "lastName"
    ];
    let valid = true;
    requiredFields.forEach((field) => {
      if (!formData[field]) {
        valid = false;
        setErrors("Please complete all required fields.");
      }
    });
    return valid;
  };


  const handleSubmit = async (e) => {
    
     

    e.preventDefault();

  

    // Ensure that required fields are validated correctly
    if (!validateForm()) {
      return;
    }
    

    try {
      const data = await PetApi.getSinglePet(formData.petID);
      formData.pet = data.data; 
      console.log("form data console",formData);

      const response = await AppointmentApi.setAppointment({
        pet: formData.pet,
        appointmentType: formData.appointmentType,
        vetPreference: formData.vetPreference,
        date: formData.date,
        time: formData.timeSlot,
        email: formData.email,
        phone: formData.phone,
        firstName: formData.firstName,
        lastName: formData.lastName,
        reason: formData.reason,
      });
      console.log("Appointment successfully booked: ", response);
      alert("Appointment successfully booked!");

      // Reset form data after submission
      setFormData({
        petID: "",
        appointmentType: "",
        vetPreference: "",
        date: "",
        timeSlot: "",
        email: "",
        phone: "",
        firstName: "",
        lastName: "",
        reason: "",
      });
    } catch (error) {
      console.error("Error booking appointment: ", error);
      alert("Error booking appointment: " + error.message);
    }
  };

  return (
    <div className="bg-white p-6 shadow-2xl rounded-md max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-center">
        Booking your clinic appointment
      </h2>
      <div className="flex justify-between mb-6">
        {/* Progress indicators */}
      </div>
      {errors && <p className="text-red">{errors}</p>}
      {step === 1 && (
        <ClientInformation
          nextStep={nextStep}
          handleChange={handleChange}
          formData={formData}
        />
      )}
      {step === 2 && (
        <AppointmentDate
          nextStep={nextStep}
          prevStep={prevStep}
          handleChange={handleChange}
          formData={formData}
        />
      )}
      {step === 3 && (
        <UserDetails
          prevStep={prevStep}
          handleChange={handleChange}
          formData={formData}
          handleSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default AppointmentForm;