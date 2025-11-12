import React from "react";
import backImg from "../images/vet_and_dog.jpg";
import consultation from "../images/consultation.jpg";
import vaccination from "../images/vaccination.jpg";
import dentalCare from "../images/dental_care.jpg";
import diagnostics from "../images/diagnostics.jpg";
import fleaTick from "../images/flea_tick.jpg";
import microchipping from "../images/microchipping.jpg";
import surgery from "../images/surgery.jpg";
import desexing from "../images/desexing.png";
import prescription from "../images/prescription_diet.jpg";
import behavior from "../images/behavioral_training.jpg";
import daycare from "../images/daycare.jpg";
import therapy from "../images/physical_therapy.jpg";
import breeding from "../images/pregnancy.jpg";
import ophthamology from "../images/ophthamology.jpg";
import euthanasia from "../images/euthanasia.jpg";

const Services = () => {
  const services = [
    {
      name: "Consultations",
      description:
        "Comprehensive health checkups, dietary advice, and expert guidance on various pet concerns.",
      img: consultation,
    },
    {
      name: "Vaccinations",
      description:
        "Essential vaccines to protect your pet from serious diseases and maintain long-term health.",
      img: vaccination,
    },
    {
      name: "Dental Care",
      description:
        "Dental cleanings, extractions, and oral care to keep your pet’s teeth and gums healthy.",
      img: dentalCare,
    },
    {
      name: "Diagnostics",
      description:
        "Quick diagnostics, including blood tests, X-rays, and ultrasound, to detect underlying health issues and monitor your pet's internal health.",
      img: diagnostics,
    },
    {
      name: "Flea and Tick Control",
      description:
        "Preventative and treatment solutions to keep your pet free from fleas and ticks.",
      img: fleaTick,
    },
    {
      name: "Microchip",
      description:
        "Permanent identification to help reunite lost pets with their owners.",
      img: microchipping,
    },
    {
      name: "Surgery",
      description:
        "Specialized surgical procedures, including orthopaedic and soft tissue operations.",
      img: surgery,
    },
    {
      name: "Desexing",
      description:
        "Spaying and neutering to control overpopulation and improve pet health.",
      img: desexing,
    },
    {
      name: "Prescription Diets and Medications",
      description:
        "Tailored diets and medications to address specific health conditions.",
      img: prescription,
    },
    {
      name: "Behavioral Training",
      description:
        "Training services to address behavioral issues and improve obedience.",
      img: behavior,
    },
    {
      name: "Boarding and Daycare",
      description: "Safe and comfortable care for your pet while you’re away.",
      img: daycare,
    },
    {
      name: "Rehabilitation and Physical Therapy",
      description:
        "Post-surgery rehabilitation to improve mobility and manage pain.",
      img: therapy,
    },
    {
      name: "Breeding and Pregnancy Care",
      description: "Expert care for breeding pets and pregnancy monitoring.",
      img: breeding,
    },
    {
      name: "Ophthalmology",
      description:
        "Eye care services for diagnosing and treating ocular conditions.",
      img: ophthamology,
    },
    {
      name: "End-of-Life Care",
      description:
        "Compassionate euthanasia and burial services for your pet’s final moments.",
      img: euthanasia,
    },
  ];

  return (
    <div>
      {/* Background Image Section */}
      <div
        className="h-80 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(${backImg})`,
          backgroundSize: "120%",
          backgroundPosition: "center left",
        }}
      >
        <h1 className="text-7xl font-bold text-black">Services</h1>
      </div>

      {/* Subheading Section */}
      <section className="bg-gray-100 py-8 flex items-center justify-center">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold text-gray-800">
            Comprehensive Care for Your Pets
          </h2>
          <p className="mt-4 text-gray-600 text-lg w-4/6 mx-auto">
            We provide compassionate care to ensure your pet's health and
            well-being. Our experienced veterinarians offer a wide range of
            services, from routine checkups to advanced diagnostics and
            surgeries. We're dedicated to making every visit as comfortable and
            stress-free as possible for both you and your pet.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-6 pt-6 pb-6">
        <h2 className="text-4xl font-semibold text-gray-800 text-center mb-8">
          Our Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative bg-white shadow-lg rounded-lg overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl"
            >
              <div className="relative group">
                <img
                  src={service.img}
                  alt={service.name}
                  className="w-full h-56 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white p-4 text-xl">
                    {service.description}
                  </p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800">
                  {service.name}
                </h3>
                <a
                  href="#"
                  className="mt-4 inline-block text-[#3B82F6] hover:text-[#1D4ED8]"
                >
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Call to action section */}
      <section className="bg-blue text-black text-center py-8 mt-10">
        <h2 className="text-3xl font-semibold">
          Ready to book a service for your pet?
        </h2>
        <p className="mt-4 text-lg">
          Schedule an appointment with our expert veterinarians today.
        </p>
        <a
          href="/book-online"
          className="mt-6 inline-block bg-darkblue text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
        >
          Book an Appointment
        </a>
      </section>
    </div>
  );
};

export default Services;
