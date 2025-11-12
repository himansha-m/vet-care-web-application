import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PetApi from '../api/PetApi';
import AppointmentApi from '../api/AppointmentApi'; // Assuming you have an API to fetch appointments
import { UserContext } from "../context/UserContext";

const PetProfile = () => {
    const navigate = useNavigate();
    const { pet_id } = useParams();
    const { Account } = useContext(UserContext);
    const [pet, setPet] = useState({});
    const [appointments, setAppointments] = useState([]);
    const [showAppointments, setShowAppointments] = useState(false);

    // Fetch pet details
    const getPetDetails = async () => {
        try {
            const response = await PetApi.getSinglePet(pet_id);
            setPet(response.data);
        } catch (error) {
            console.error('Error fetching pet details:', error);
            alert('Failed to fetch pet details. Please try again.');
        }
    };

    // Fetch appointments for this pet
    const getAppointmentsForPet = async () => {
        try {
            const response = await AppointmentApi.getAppointmentByPetId(pet_id); // Assuming this API exists
            setAppointments(response.data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
            alert('Failed to fetch appointments. Please try again.');
        }
    };

    useEffect(() => {
        getPetDetails();
    }, [Account]);

    const handleBookAppointment = () => {
        navigate("/book-online");
    };

    const handleViewHistory = () => {
        alert(`Viewing history for ${pet.name}`);
    };

    const handleViewPrescription = () => {
        alert(`Viewing prescription for ${pet.name}`);
    };

    const handleViewAppointments = async () => {
        await getAppointmentsForPet();
        setShowAppointments(!showAppointments); // Toggle appointment visibility
    };

    return (
        <div className="max-w-md mx-auto bg-white shadow-md rounded-lg overflow-hidden mt-8 p-4">
            <img 
                src={pet.imageUrl} 
                alt={pet.name} 
                className="w-full h-68 object-cover"
            />
            <h2 className="text-2xl font-bold mt-4">{pet.name}</h2>
            <p>Age: {pet.age}</p>
            <p>Weight: {pet.weight} kg</p>
            <p>Breed: {pet.breed}</p>
            <p>Date of Birth: {new Date(pet.dateOfBirth).toLocaleDateString()}</p>

            <div className="mt-4 flex justify-between">
                <button 
                    onClick={handleBookAppointment} 
                    className="bg-blue-500 text-black py-2 px-4 rounded bg-darkblue hover:bg-blue-600 mr-4"
                >
                    Book Appointment
                </button>
                <button 
                    onClick={handleViewHistory} 
                    className="bg-green-500 text-black py-2 px-4 rounded bg-darkblue hover:bg-green-600 mr-4"
                >
                    View History
                </button>
                <button 
                    onClick={handleViewPrescription} 
                    className="bg-yellow-500 text-black py-2 px-4 rounded bg-darkblue hover:bg-yellow-600"
                >
                    View Prescription
                </button>
            </div>

            <div className="mt-4">
                <button 
                    onClick={handleViewAppointments} 
                    className="bg-purple-500 text-black py-2 px-4 rounded bg-darkblue hover:bg-purple-600 mt-4"
                >
                    {showAppointments ? "Hide Appointments" : "View Appointments"}
                </button>

                {showAppointments && (

                    <div className="mt-4">
                        {appointments.length > 0 ? (
                            appointments.map((appointment) => (
                                <div key={appointment.id} className="border border-gray-300 p-2 mb-2">
                                    <p><strong>Date:</strong> {new Date(appointment.date).toLocaleDateString()}</p>
                                    <p><strong>Time:</strong> {appointment.time}</p>
                                    <p><strong>Vet:</strong> {appointment.vetPreferance}</p>
                                    <p><strong>Notes:</strong> {appointment.reason}</p>
                                </div>
                            ))
                        ) : (
                            <p>No appointments found for this pet.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PetProfile;