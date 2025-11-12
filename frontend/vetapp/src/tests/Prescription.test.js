import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { useNavigate } from 'react-router-dom';
import Prescription from '../components/Prescription'; 

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(),
}));

describe('Prescription Component', () => {
    const mockNavigate = jest.fn();

    beforeEach(() => {
        useNavigate.mockReturnValue(mockNavigate);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test('renders the Prescription component with correct heading', () => {
        render(<Prescription />);

        // Check if the heading is rendered
        const headingElement = screen.getByText(/Prescriptions/i);
        expect(headingElement).toBeInTheDocument();
    });

    test('renders the Request A Prescripiton section', () => {
        render(<Prescription />);

        // Check if the Request A Prescripiton section is rendered
        const requestPrescriptionHeading = screen.getByText(/Request A Prescripiton/i);
        expect(requestPrescriptionHeading).toBeInTheDocument();

        // Check if the Request Prescripiton button is rendered
        const requestPrescriptionButton = screen.getByText(/Request Prescripiton →/i);
        expect(requestPrescriptionButton).toBeInTheDocument();
    });
});
