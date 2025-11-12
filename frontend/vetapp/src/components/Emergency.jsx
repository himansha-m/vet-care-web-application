import React from "react";
import vetImg from "../images/vet_and_dog.jpg"; // Using the same image for both banner and vet section

const Emergency = () => {
  return (
    <div>
      {/* Banner Section */}
      <div
        className="h-80 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(${vetImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-5xl font-bold text-white">Emergency Vet</h1>
      </div>

 {/* Standard Hours Section */}
 <section className="bg-gray-100 py-8">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-semibold mb-4">Standard Hours Vet Emergency</h2>
          <p className="text-lg text-gray-700">
            If you have an emergency during business hours, we will provide attention as soon as possible and no booking is required. Where possible, ask someone to call ahead and let us know you are on your way.
          </p>
          <p className="mt-4 text-lg text-gray-700">
            For non-emergency issues, please use standard booking methods.
          </p>
          <div className="mt-6 flex space-x-4">
            <div className="w-2/5">
              <p className="text-lg font-semibold">Address:</p>
              <p>124 La Trobe Street, Melbourne, 3000, VIC</p>
              <p className="text-lg font-semibold mt-4">Phone:</p>
              <p>(03) 1234 5678</p>
              <p className="text-lg font-semibold mt-4">Opening Hours:</p>
              <ul>
                <li>Monday: 8:00am - 6:00pm</li>
                <li>Tuesday: 8:00am - 6:00pm</li>
                <li>Wednesday: 8:00am - 6:00pm</li>
                <li>Thursday: 8:00am - 6:00pm</li>
                <li>Friday: 8:00am - 6:00pm</li>
                <li>Saturday: CLOSED</li>
                <li>Sunday: CLOSED</li>
              </ul>
            </div>
            <div className="w-3/5">
              <img
                src={vetImg}
                alt="Vet holding dog"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>

          {/* Emergency Buttons aligned to the left */}
          <div className="mt-6 flex space-x-4 justify-start">
            <a
              href="#after-hours"
              className="bg-[#156ba0] text-white px-8 py-3 rounded-full font-semibold transition hover:bg-[#125b87] shadow-md"
            >
              After Hours Emergency
            </a>
            <a
              href="#what-to-do"
              className="bg-[#2c2c2c] text-white px-8 py-3 rounded-full font-semibold transition hover:bg-[#1e1e1e] shadow-md"
            >
              What to Do In an Emergency
            </a>
          </div>
        </div>
      </section>

      {/* After Hours Section */}
      <section className="py-8 bg-white" id="after-hours">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-8">After-Hours Emergency Clinics</h2>

          {/* Clinic 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
            {/* Google Map */}
            <div>
              <iframe
                title="CARE Centre for Animal Referral & Emergency COLLINSWOOD"
                className="w-full h-64 rounded-lg"
                src="https://maps.google.com/maps?q=5%20Hood%20Street,%20Collingwood,%203066,%20VIC&t=&z=13&ie=UTF8&iwloc=&output=embed"
              />
            </div>

            {/* Clinic Info */}
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">CARE Centre for Animal Referral & Emergency COLLINGWOOD</h3>
              <p className="text-sm text-gray-500 mb-4">— AFTER HOURS</p>

              <div className="flex items-center mb-3">
                <span className="text-gray-600 mr-2">📍</span>
                <p className="text-gray-800">5 Hood Street, Collingwood, 3066, VIC</p>
              </div>

              <div className="flex items-center mb-3">
                <span className="text-gray-600 mr-2">📞</span>
                <p className="text-gray-800">(03) 9417 6417</p>
              </div>

              <div className="flex items-center">
                <span className="text-gray-600 mr-2">🌐</span>
                <a
                  href="https://carevet.com.au/contact/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Website
                </a>
              </div>
            </div>
          </div>

          {/* Clinic 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
            {/* Google Map */}
            <div>
              <iframe
                title="Animal Referral Hospital ESSENDON"
                className="w-full h-64 rounded-lg"
                src="https://maps.google.com/maps?q=72%20Lingayen%20Ave,%20Essendon%20Fields,%20VIC,%203041&t=&z=13&ie=UTF8&iwloc=&output=embed"
              />
            </div>

            {/* Clinic Info */}
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">Animal Referral Hospital ESSENDON</h3>
              <p className="text-sm text-gray-500 mb-4">— AFTER HOURS</p>

              <div className="flex items-center mb-3">
                <span className="text-gray-600 mr-2">📍</span>
                <p className="text-gray-800">72 Lingayen Ave, Essendon Fields, 3041, VIC</p>
              </div>

              <div className="flex items-center mb-3">
                <span className="text-gray-600 mr-2">📞</span>
                <p className="text-gray-800">(03) 9379 0700</p>
              </div>

              <div className="flex items-center">
                <span className="text-gray-600 mr-2">🌐</span>
                <a
                  href="https://arhvets.com.au/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Website
                </a>
              </div>
            </div>
          </div>

          {/* Clinic 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
            {/* Google Map */}
            <div>
              <iframe
                title="Advanced Vetcare KENSINGTON"
                className="w-full h-64 rounded-lg"
                src="https://maps.google.com/maps?q=26%20Robertson%20Street,%20Kensington,%203031,%20VIC&t=&z=13&ie=UTF8&iwloc=&output=embed"
              />
            </div>

            {/* Clinic Info */}
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">Advanced Vetcare KENSINGTON</h3>
              <p className="text-sm text-gray-500 mb-4">— AFTER HOURS</p>

              <div className="flex items-center mb-3">
                <span className="text-gray-600 mr-2">📍</span>
                <p className="text-gray-800">26 Robertson Street, Kensington, 3031, VIC</p>
              </div>

              <div className="flex items-center mb-3">
                <span className="text-gray-600 mr-2">📞</span>
                <p className="text-gray-800">(03) 9329 0400</p>
              </div>

              <div className="flex items-center">
                <span className="text-gray-600 mr-2">🌐</span>
                <a
                  href="https://advancedvetcare.com.au/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Website
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Do in an Emergency Section */}
      <section className="bg-gray-100 py-8" id="what-to-do">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-4">What to Do in an Emergency</h2>
          <ul className="list-disc pl-8 text-lg text-gray-700">
            <li>Remain calm and ensure you and your pet are removed from further harm.</li>
            <li>Be cautious when handling your pet as they may be in pain and react unpredictably.</li>
            <li>Call or visit the nearest emergency center for immediate first aid advice.</li>
            <li>Secure your pet for transport, ensuring their comfort and safety.</li>
            <li>If possible, take someone with you to help.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Emergency;
