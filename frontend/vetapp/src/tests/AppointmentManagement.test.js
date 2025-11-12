import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AppointmentManagement from '../components/AppointmentManagement';
import { useNavigate } from 'react-router-dom';

// Mock the useNavigate hook
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: jest.fn(),
}));

describe('AppointmentManagement Component', () => {
    const mockNavigate = jest.fn();

    beforeEach(() => {
        useNavigate.mockReturnValue(mockNavigate);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test('renders Appointment Features heading', () => {
        render(<AppointmentManagement />);
        // Check if the Appointment Features heading is rendered
        const headingElement = screen.getByText(/Appointment Features/i);
        expect(headingElement).toBeInTheDocument();
    });

    test('renders Appointment Booking section', () => {
        render(<AppointmentManagement />);
        // Check if the Appointment Booking section is rendered
        const bookingHeading = screen.getByText(/Appointment Booking/i);
        expect(bookingHeading).toBeInTheDocument();

        // Check if the Book Appointments button is rendered
        const bookingButton = screen.getByText(/Book Appointments →/i);
        expect(bookingButton).toBeInTheDocument();
    });

    test('renders Appointment Management section', () => {
        render(<AppointmentManagement />);
        // Check if the Appointment Management section is rendered
        const managementHeading = screen.getByText(/Appointment Management/i);
        expect(managementHeading).toBeInTheDocument();
        
        // Check if the Manage Appointments button is rendered
        const managementButton = screen.getByText(/Manage Appointments →/i);
        expect(managementButton).toBeInTheDocument();
    });

    test('navigates to /book-online when Book Appointments button is clicked', () => {
        render(<AppointmentManagement />);
        // Click the Book Appointments button
        const bookingButton = screen.getByText(/Book Appointments →/i);
        fireEvent.click(bookingButton);
        // Check if the navigation was successful
        expect(mockNavigate).toHaveBeenCalledWith('/book-online');
    });

    test('navigates to /appointment-view when Manage Appointments button is clicked', () => {
        render(<AppointmentManagement />);
        // Click the Manage Appointments button
        const managementButton = screen.getByText(/Manage Appointments →/i);
        fireEvent.click(managementButton);
        // Check if the navigation was successful
        expect(mockNavigate).toHaveBeenCalledWith('/appointment-view');
    });
});
