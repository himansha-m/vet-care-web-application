import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import PrescriptionRequest from '../components/PrescriptionRequest';
import { UserContext } from '../context/UserContext';
import PetApi from '../api/PetApi';
import PrescriptionApi from '../api/PrescriptionApi';

// Mock the APIs
jest.mock('../api/PetApi');
jest.mock('../api/PrescriptionApi');

// Mock the PrescriptionModal component
jest.mock('../components/PrescriptionModal', () => ({ isOpen, onClose, onSubmit }) => (
    isOpen ? (
      <div>
        <button onClick={() => onSubmit({ name: 'Medication C', authoriseNumber: '54321' })}>Submit</button>
        <button onClick={onClose}>Close</button>
      </div>
    ) : null
  ));

const mockAccount = { id: 1, name: 'Test User' };
const mockPets = [
    { id: 1, name: 'Fluffy' },
    { id: 2, name: 'Spot' }
];
const mockPrescriptions = [
    { id: 1, name: 'Medication A', authoriseNumber: '12345', actions: 'Renew' },
    { id: 2, name: 'Medication B', authoriseNumber: '67890', actions: 'Renew' }
];

describe('PrescriptionRequest Component', () => {
    beforeEach(() => {
        PetApi.getUserPets.mockResolvedValue({ data: mockPets });
        PrescriptionApi.findPrescriptionByPetId.mockResolvedValue({ data: mockPrescriptions });
        PrescriptionApi.createPrescription.mockResolvedValue({});
    });

    test('renders pet selector and prescription history', async () => {
        render(
            <UserContext.Provider value={{ account: mockAccount }}>
                <PrescriptionRequest />
            </UserContext.Provider>
        );

        // Check if pet selector is rendered
        expect(screen.getByText('Pet Selector')).toBeInTheDocument();

        // Wait for pets to be loaded
        await waitFor(() => expect(screen.getByText('Fluffy')).toBeInTheDocument());
        expect(screen.getByText('Spot')).toBeInTheDocument();

        // Check if prescription history section is rendered
        expect(screen.getByText('Previous Prescription History')).toBeInTheDocument();
    });

    test('fetches and displays prescriptions for selected pet', async () => {
        render(
            <UserContext.Provider value={{ account: mockAccount }}>
                <PrescriptionRequest />
            </UserContext.Provider>
        );

        // Wait for pets to be loaded
        await waitFor(() => expect(screen.getByText('Fluffy')).toBeInTheDocument());

        // Select a pet
        fireEvent.change(screen.getByRole('combobox'), { target: { value: '1' } });

        // Wait for prescriptions to be loaded
        await waitFor(() => expect(screen.getByText('Medication A')).toBeInTheDocument());
        expect(screen.getByText('Medication B')).toBeInTheDocument();
    });

    test('opens modal when "Request New Prescription" is clicked', async () => {
        render(
            <UserContext.Provider value={{ account: mockAccount }}>
                <PrescriptionRequest />
            </UserContext.Provider>
        );

        // Wait for pets to be loaded
        await waitFor(() => expect(screen.getByText('Fluffy')).toBeInTheDocument());

        // Select a pet
        fireEvent.change(screen.getByRole('combobox'), { target: { value: '1' } });

        // Click "Request New Prescription"
        fireEvent.click(screen.getByText('Request New Prescription'));

        // Check if modal is opened
        expect(screen.getByText('Submit')).toBeInTheDocument();
    });

    test('alerts when "Request New Prescription" is clicked without selecting a pet', async () => {
        window.alert = jest.fn();

        render(
            <UserContext.Provider value={{ account: mockAccount }}>
                <PrescriptionRequest />
            </UserContext.Provider>
        );

        // Click "Request New Prescription" without selecting a pet
        fireEvent.click(screen.getByText('Request New Prescription'));

        // Check if alert is called
        expect(window.alert).toHaveBeenCalledWith('Please select a pet first.');
    });

    test('submits new prescription and updates prescription list', async () => {
        render(
          <UserContext.Provider value={{ account: mockAccount }}>
            <PrescriptionRequest />
          </UserContext.Provider>
        );
    
        // Wait for pets to be loaded
        await waitFor(() => expect(screen.getByText('Fluffy')).toBeInTheDocument());
    
        // Select a pet
        fireEvent.change(screen.getByRole('combobox'), { target: { value: '1' } });
    
        // Click "Request New Prescription"
        fireEvent.click(screen.getByText('Request New Prescription'));
    
        // Click "Submit" button in mocked modal to simulate form submission
        fireEvent.click(screen.getByText('Submit'));
    
        // Wait for the new prescription to appear in the prescription list
        await waitFor(() => expect(screen.getByText('Medication C')).toBeInTheDocument());
    });
});