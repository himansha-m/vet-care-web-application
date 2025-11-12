import React from "react";
import AppointmentForm from "./AppointmentForm";
import backImg from "../images/vet_and_dog.jpg";

const Appointment = () => {
  return (
    <div>
      
      {/* Title */}
      <div
        className="h-80 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(${backImg})`,
          backgroundSize: "120%",
          backgroundPosition: "center left",
        }}
      >
      <header className="h-72 bg-cover bg-center flex items-center justify-center">
        <h1 className="text-7xl font-bold text-black">Book Appointment</h1>
      </header>
      </div>


      {/* Appointment Form */}
      <div className="container mx-auto py-10">
        <AppointmentForm />
      </div>
    </div>
  );
};

export default Appointment;
