import React, { useContext, useState, useEffect } from 'react';
import { UserContext } from '../context/UserContext';
import PetApi from '../api/PetApi';
import PrescriptionModal from './PrescriptionModal'; 
import PrescriptionApi from '../api/PrescriptionApi';

const PrescriptionRequest = () => {
    const { account } = useContext(UserContext);
    const [pets, setPets] = useState([]);
    const [selectedPet, setSelectedPet] = useState(null); // Changed to null initially
    const [prescriptions, setPrescriptions] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false); 

    useEffect(() => {
        const getPetbyUserID = async (userID) => {
            try {
                const response = await PetApi.getUserPets(userID);
                setPets(Array.isArray(response.data) ? response.data : []);
            } catch (error) {
                console.error('Error fetching pets:', error);
                setPets([]);
            }
        };

        if (account && account.id) {
            getPetbyUserID(account.id);
        }
    }, [account]);

    

    const handlePetChange = async (event) => {
        const petId = event.target.value;
        if (petId === "Select Pet") {
            setSelectedPet(null); 
            setPrescriptions([]);
        } else {
            const pet = pets.find(p => p.id === Number(petId));
            setSelectedPet(pet);
            try {
                console.log("Fetching prescription for pet ID:", petId);
                
                const response = await PrescriptionApi.findPrescriptionByPetId(petId); 
                setPrescriptions(Array.isArray(response.data) ? response.data : []);
                
                console.log(response.data);
            } catch (error) {
                console.error('Error fetching prescriptions:', error);
            }
        }
    };

    const handleAddPrescription = () => {
        if (selectedPet) {
            setIsModalOpen(true); // Open the modal only if a pet is selected
        } else {
            alert("Please select a pet first.");
        }
    };

    const handleModalClose = () => {
        setIsModalOpen(false); 
    };

    const handlePrescriptionSubmit = async (newPrescription) => {
        try {
            await PrescriptionApi.createPrescription({ ...newPrescription, petId: selectedPet.id });
            setPrescriptions([...prescriptions, { id: prescriptions.length + 1, ...newPrescription }]);
        } catch (error) {
            console.error('Error creating prescription:', error);
        }
    };

    return (
        <div className="container mx-auto px-6 py-8">
            <div className="border rounded-lg p-6 mb-8 shadow-lg bg-white">
                <h2 className="text-2xl font-bold mb-4">Pet Selector</h2>
                <select 
                    className="border rounded p-3 w-full text-lg"
                    value={selectedPet ? selectedPet.id : "Select Pet"}
                    onChange={handlePetChange}
                >
                    <option value="Select Pet">Select Pet</option> {/* Default option */}
                    {pets.map(pet => (
                        <option key={pet.id} value={pet.id}>
                            {pet.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="border rounded-lg p-6 mb-8 shadow-lg bg-white">
                <h2 className="text-2xl font-bold mb-4">Previous Prescription History</h2>
                {prescriptions.length === 0 ? (
                    <p>No prescriptions found for {selectedPet ? selectedPet.name : "the selected pet"}.</p>
                ) : (
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead>
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Medication Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Frequency(Days)</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dosage(mg)</th>

                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {prescriptions.map(prescription => (
                                <tr key={prescription.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{prescription.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{prescription.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{prescription.dosageFrequency}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{prescription.dosageAmount}</td>

                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                <button 
                    className="mt-4 bg-blue text-white px-6 py-3 rounded hover:bg-blue-700 transition duration-200"
                    onClick={handleAddPrescription}
                >
                    Request New Prescription
                </button>
            </div>

            

            <PrescriptionModal 
                isOpen={isModalOpen}
                onClose={handleModalClose}
                onSubmit={handlePrescriptionSubmit}
                selectedPet={selectedPet}
            />
        </div>
    );
};

export default PrescriptionRequest;