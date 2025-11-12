import React from 'react';
import { Link } from 'react-router-dom';
import consultation from "../images/consultation.jpg";
import { useNavigate } from 'react-router-dom';
import appmang from "../images/appmang.jpg";
import puppy from "../images/puppy.png";
import puppy2 from "../images/puppy2.png";
const Prescription = () => {
  const navigate = useNavigate();
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-blue-300">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-8">Prescriptions</h1>
      <div className="space-x-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
         
            <div
              
              className=" pl-10 relative bg-white shadow-lg rounded-lg overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl"
            >
              <div className="relative group">
                <img
                  src={puppy}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white p-4 text-xl">
                    Request a new or existing prescription to be filled
                  </p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800">
                  Request A Prescripiton
                </h3>
                <button 
                type="button" 
                onClick={() => navigate('/prescription-request')} 
                className="mt-4 inline-block text-[#3B82F6] hover:text-[#1D4ED8]"
              >
                Request Prescripiton →
              </button>
              </div>
            </div>

          
       
        <div
              
              className=" pr-10 relative bg-white shadow-lg rounded-lg overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl"
            >
              <div className="relative group">
                <img
                  src={puppy2}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white p-4 text-xl">
                    View your previous or ongoing prescripitons for your pets
                  </p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800">
                Prescription History
                </h3>
                <button 
                type="button" 
                onClick={() => navigate('/appointment-view')} 
                className="mt-4 inline-block text-[#3B82F6] hover:text-[#1D4ED8]"
              >
                Manage Appointments →
              </button>
              </div>
            </div>
          
        </div>
        
      </div>
      
    </div>
  );
};

export default Prescription;