import React from 'react';
import catImage from "../images/vet_and_dog.jpg"; // Placeholder for the cat image
import teamImage from "../images/vet_and_dog.jpg"; // Placeholder for the team images

const AboutUs = () => {
  return (
    <div>
      {/* Banner Section */}
      <div
        className="h-80 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(${teamImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <h1 className="text-5xl font-bold text-white">About Us</h1>
      </div>

      {/* Who Are We Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-semibold text-[#156ba0] mb-6">Who Are We?</h2>
            <p className="text-lg text-gray-700 mb-6">
              We aim to provide the highest standard of care to all pets. At Walton Vet, we offer modern, professional, and affordable health care for your pets. We make your pet feel at ease in our clinic with a caring and gentle approach to treatment and consultations.
            </p>
            <ul className="list-disc pl-5 text-gray-700 mb-6">
              <li>Knowledge in medicine, surgery, and animal behavior.</li>
              <li>With a wide range of interests and expertise.</li>
            </ul>
            <div className="flex space-x-4">
              <a
                href="#team"
                className="bg-[#156ba0] text-white px-6 py-3 rounded-full font-semibold transition hover:bg-[#125b87] shadow-md"
              >
                Meet The Team
              </a>
              <a
                href="/contact"
                className="bg-[#2c2c2c] text-white px-6 py-3 rounded-full font-semibold transition hover:bg-[#1e1e1e] shadow-md"
              >
                Contact Us
              </a>
            </div>
          </div>
          <div className="md:w-1/2 mt-10 md:mt-0">
            <img src={catImage} alt="Cat" className="w-full h-auto rounded-lg shadow-lg" />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-100 py-16" id="team">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-semibold text-[#156ba0] mb-8 text-center">Our dedicated team is always here for your pets.</h2>
          <p className="text-center text-gray-700 mb-12">
            At our Veterinary Clinic, you'll be fully supported with sound advice first and foremost.
          </p>
          
          <div className="flex flex-wrap justify-center">
            {/* Team Members */}
            <div className="w-full sm:w-1/2 md:w-1/4 p-4">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <img src={teamImage} alt="Dr Paul May" className="w-full h-48 object-cover rounded-full mb-4" />
                <h3 className="text-xl font-semibold text-[#156ba0] mb-2">Dr Paul May</h3>
                <p className="text-gray-700 text-sm">Veterinarian</p>
              </div>
            </div>

            <div className="w-full sm:w-1/2 md:w-1/4 p-4">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <img src={teamImage} alt="Dr Ellie" className="w-full h-48 object-cover rounded-full mb-4" />
                <h3 className="text-xl font-semibold text-[#156ba0] mb-2">Dr Ellie</h3>
                <p className="text-gray-700 text-sm">Veterinarian</p>
              </div>
            </div>

            <div className="w-full sm:w-1/2 md:w-1/4 p-4">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <img src={teamImage} alt="Dr Olivia" className="w-full h-48 object-cover rounded-full mb-4" />
                <h3 className="text-xl font-semibold text-[#156ba0] mb-2">Dr Olivia</h3>
                <p className="text-gray-700 text-sm">Veterinarian</p>
              </div>
            </div>

            <div className="w-full sm:w-1/2 md:w-1/4 p-4">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <img src={teamImage} alt="Dr Lucie" className="w-full h-48 object-cover rounded-full mb-4" />
                <h3 className="text-xl font-semibold text-[#156ba0] mb-2">Dr Lucie</h3>
                <p className="text-gray-700 text-sm">Veterinarian</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    
  );
};

export default AboutUs;
