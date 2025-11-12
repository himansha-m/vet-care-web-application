import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ClientInformation from '../components/ClientInformation';
import { UserContext } from '../context/UserContext';
import PetApi from '../api/PetApi';

// Mock the PetApi
jest.mock('../api/PetApi');

const mockNextStep = jest.fn();
const mockHandleChange = jest.fn();
const mockFormData = {
    petID: '',
    appointmentType: '',
    vetPreference: 'noPreference'
};

const mockAccount = {
    id: '123'
};

const renderComponent = (account = mockAccount) => {
    return render(
        <UserContext.Provider value={{ account }}>
            <ClientInformation
                nextStep={mockNextStep}
                handleChange={mockHandleChange}
                formData={mockFormData}
            />
        </UserContext.Provider>
    );
};

describe('ClientInformation Component', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('renders without crashing', () => {
        renderComponent();
        expect(screen.getByText('Appointment Preferences')).toBeInTheDocument();
    });

    test('fetches and displays pets', async () => {
        const mockPets = [
            { id: '1', name: 'Buddy', breed: 'Golden Retriever' },
            { id: '2', name: 'Mittens', breed: 'Tabby Cat' }
        ];
        PetApi.getUserPets.mockResolvedValueOnce({ data: mockPets });

        renderComponent();

        await waitFor(() => {
            expect(screen.getByText('Buddy (Golden Retriever)')).toBeInTheDocument();
            expect(screen.getByText('Mittens (Tabby Cat)')).toBeInTheDocument();
        });
    });

    test('displays no pets available when there are no pets', async () => {
        PetApi.getUserPets.mockResolvedValueOnce({ data: [] });

        renderComponent();

        await waitFor(() => {
            expect(screen.getByText('No pets available')).toBeInTheDocument();
        });
    });

    test('handles pet selection change', () => {
        renderComponent();

        fireEvent.change(screen.getByLabelText('Select Your Pet:'), {
            target: { value: '1' }
        });

        expect(mockHandleChange).toHaveBeenCalledWith('petID');
    });

    test('handles appointment type selection change', () => {
        renderComponent();

        fireEvent.change(screen.getByLabelText('Appointment Type:'), {
            target: { value: 'Consultations' }
        });

        expect(mockHandleChange).toHaveBeenCalledWith('appointmentType');
    });

    test('handles vet preference selection change', () => {
        renderComponent();

        fireEvent.change(screen.getByLabelText('Vet Preference:'), {
            target: { value: 'Dr. Emily Harrison' }
        });

        expect(mockHandleChange).toHaveBeenCalledWith('vetPreference');
    });

    test('calls nextStep on button click', () => {
        renderComponent();

        fireEvent.click(screen.getByText('Next'));

        expect(mockNextStep).toHaveBeenCalled();
    });
});