import React, { useState } from 'react';

const PrescriptionModal = ({ isOpen, onClose, onSubmit,selectedPet }) => {
    const [medicationName, setMedicationName] = useState('');
    const [date, setDate] = useState('');
    const [length, setLength] = useState('');
    const [dosageFrequency, setDosageFrequency] = useState('');
    const [dosageAmount, setDosageAmount] = useState('');
    const [authoriseNumber, setAuthoriseNumber] = useState('');
    const handleChange = (e) => {
        const { name, value } = e.target;

        switch (name) {
            case 'medicationName':
                setMedicationName(value);
                break;
            case 'date':
                setDate(value);
                break;
            case 'length':
                setLength(value);
                break;
            case 'dosageFrequency':
                setDosageFrequency(value);
                break;
            case 'dosageAmount':
                setDosageAmount(value);
                break;
            case 'authoriseNumber':
                setAuthoriseNumber(value);
                break;
            default:
                break;
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ 
            pet: selectedPet,
            name: medicationName, 
            date, 
            length, 
            dosageFrequency: Number(dosageFrequency), // Convert to a number
            dosageAmount: Number(dosageAmount), // Convert to a number
            authoriseNumber 
        });
        setMedicationName('');
        setDate('');
        setLength('');
        setDosageFrequency('');
        setDosageAmount('');
        setAuthoriseNumber('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg p-6 w-1/3">
                <h2 className="text-xl font-bold mb-4">Request New Prescription</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor='medicationName' className="block mb-1">Medication Name:</label>
                        <input
                            id='medicationName'
                            type="text"
                            name="medicationName" // Set name attribute
                            value={medicationName}
                            onChange={handleChange}
                            className="border rounded p-2 w-full"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor='date' className="block mb-1">Date:</label>
                        <input
                            id='date'
                            type="date"
                            name="date" // Set name attribute
                            value={date}
                            onChange={handleChange}
                            className="border rounded p-2 w-full"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor='length' className="block mb-1">Length:</label>
                        <input
                            id='length'
                            type="text"
                            name="length" // Set name attribute
                            value={length}
                            onChange={handleChange}
                            className="border rounded p-2 w-full"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor='dosageFrequency' className="block mb-1">Dosage Frequency:</label>
                        <input
                            id='dosageFrequency'
                            type="number"
                            name="dosageFrequency" // Set name attribute
                            value={dosageFrequency}
                            onChange={handleChange}
                            className="border rounded p-2 w-full"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor='dosageAmount' className="block mb-1">Dosage Amount:</label>
                        <input
                            id='dosageAmount'
                            type="number"
                            name="dosageAmount" // Set name attribute
                            value={dosageAmount}
                            onChange={handleChange}
                            className="border rounded p-2 w-full"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor='authoriseNumber' className="block mb-1">Authorize Number:</label>
                        <input
                            id='authoriseNumber'
                            type="text"
                            name="authoriseNumber" // Set name attribute
                            value={authoriseNumber}
                            onChange={handleChange}
                            className="border rounded p-2 w-full"
                            required
                        />
                    </div>
                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="mr-2 bg-gray-300 text-black px-4 py-2 rounded"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-blue text-white px-4 py-2 rounded"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PrescriptionModal;