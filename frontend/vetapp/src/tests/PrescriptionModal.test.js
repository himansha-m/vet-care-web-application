import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import PrescriptionModal from '../components/PrescriptionModal';

describe('PrescriptionModal Component', () => {
    const mockOnClose = jest.fn();
    const mockOnSubmit = jest.fn();
    const selectedPet = 'Fluffy';

    // Setup function to render the PrescriptionModal component
    const setup = (isOpen) => {
        return render(
            <PrescriptionModal
                isOpen={isOpen}
                onClose={mockOnClose}
                onSubmit={mockOnSubmit}
                selectedPet={selectedPet}
            />
        );
    };

    afterEach(() => {
        jest.clearAllMocks();
    });

    test('renders correctly when open', () => {
        const { getByText, getByLabelText } = setup(true);

        // Check if all elements are rendered
        expect(getByText('Request New Prescription')).toBeInTheDocument();
        expect(getByLabelText('Medication Name:')).toBeInTheDocument();
        expect(getByLabelText('Date:')).toBeInTheDocument();
        expect(getByLabelText('Length:')).toBeInTheDocument();
        expect(getByLabelText('Dosage Frequency:')).toBeInTheDocument();
        expect(getByLabelText('Dosage Amount:')).toBeInTheDocument();
        expect(getByLabelText('Authorize Number:')).toBeInTheDocument();
    });

    test('does not render when closed', () => {
        // Check if the modal is not rendered
        const { queryByText } = setup(false);

        expect(queryByText('Request New Prescription')).not.toBeInTheDocument();
    });

    test('calls onClose when cancel button is clicked', () => {
        // Check if onClose is called when cancel button is clicked
        const { getByText } = setup(true);

        fireEvent.click(getByText('Cancel'));

        expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    test('calls onSubmit with correct data when form is submitted', () => {
        // Check if onSubmit is called with correct data when form is submitted
        const { getByLabelText, getByText } = setup(true);

        fireEvent.change(getByLabelText('Medication Name:'), { target: { value: 'Med1' } });
        fireEvent.change(getByLabelText('Date:'), { target: { value: '2023-10-10' } });
        fireEvent.change(getByLabelText('Length:'), { target: { value: '7 days' } });
        fireEvent.change(getByLabelText('Dosage Frequency:'), { target: { value: '2' } });
        fireEvent.change(getByLabelText('Dosage Amount:'), { target: { value: '5' } });
        fireEvent.change(getByLabelText('Authorize Number:'), { target: { value: '12345' } });
        fireEvent.click(getByText('Submit'));

        expect(mockOnSubmit).toHaveBeenCalledWith({
            pet: selectedPet,
            name: 'Med1',
            date: '2023-10-10',
            length: '7 days',
            dosageFrequency: 2,
            dosageAmount: 5,
            authoriseNumber: '12345'
        });

        expect(mockOnClose).toHaveBeenCalledTimes(1);
    });
});