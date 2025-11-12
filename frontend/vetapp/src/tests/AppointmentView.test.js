import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import AppointmentView from '../components/AppointmentView';
import { UserContext } from "../context/UserContext";
import AppointmentApi from '../api/AppointmentApi';
import { deleteApp } from 'firebase/app';

// Mock the AppointmentApi
jest.mock('../api/AppointmentApi', () => ({
    getAllAppointment: jest.fn(),
    updateAppointment: jest.fn(),
    deleteAppointment: jest.fn(),
    
}));

const mockAccount = { id: 1 };
const mockAppointments = [
    { appointmentId: 1, date: '2023-10-01', time: '10:00', pet: { name: 'Buddy' }, firstName: 'John', appointmentType: 'Checkup' },
    { appointmentId: 2, date: '2023-10-02', time: '11:00', pet: { name: 'Max' }, firstName: 'Jane', appointmentType: 'Vaccination' }
];

describe('AppointmentView', () => {
    beforeEach(() => {
        AppointmentApi.getAllAppointment.mockResolvedValue({ data: mockAppointments });
        AppointmentApi.updateAppointment.mockResolvedValue({});
    });

    test('renders loading state initially', () => {
        // Render the AppointmentView component with loading state
        render(
            <UserContext.Provider value={{ account: mockAccount, loading: true }}>
                <AppointmentView />
            </UserContext.Provider>
        );
        expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    test('renders appointments after loading', async () => {
        // Render the AppointmentView component with loaded appointments
        await act(async () => {
            render(
                <UserContext.Provider value={{ account: mockAccount, loading: false }}>
                    <AppointmentView />
                </UserContext.Provider>
            );
        });
        // Wait for the appointments to be loaded
        await waitFor(() => {
            expect(screen.getByText('Buddy')).toBeInTheDocument();
            expect(screen.getByText('Max')).toBeInTheDocument();
        });
    });

    test('filters appointments based on search term', async () => {
        // Render the AppointmentView component with loaded appointments
        await act(async () => {
            render(
                <UserContext.Provider value={{ account: mockAccount, loading: false }}>
                    <AppointmentView />
                </UserContext.Provider>
            );
        });

        // Wait for the appointments to be loaded
        await waitFor(() => {
            expect(screen.getByText('Buddy')).toBeInTheDocument();
            expect(screen.getByText('Max')).toBeInTheDocument();
        });

        fireEvent.change(screen.getByPlaceholderText('Search appointments...'), { target: { value: 'Buddy' } });

        // Wait for the appointments to be filtered
        await waitFor(() => {
            expect(screen.queryByText('Buddy')).not.toBeInTheDocument();
        });
    });

    test('allows editing an appointment', async () => {
        // Render the AppointmentView component with loaded appointments
        await act(async () => {
            render(
                <UserContext.Provider value={{ account: mockAccount, loading: false }}>
                    <AppointmentView />
                </UserContext.Provider>
            );
        });

        // Wait for the appointments to be loaded
        await waitFor(() => {
            expect(screen.getByText('Buddy')).toBeInTheDocument();
        });

        fireEvent.click(screen.getAllByText('Edit')[0]);

        // Change the date of the appointment
        const dateInputs = screen.getAllByDisplayValue('2023-10-01');
        fireEvent.change(dateInputs[1], { target: { value: '2023-10-05' } });
        const saveButtons = screen.getAllByText('Save');
        fireEvent.click(saveButtons[0]);        
        // Wait for the appointment to be updated
        await waitFor(() => {
            expect(AppointmentApi.updateAppointment).toHaveBeenCalledWith(1, expect.objectContaining({ date: '2023-10-05' }));
        });
    });

    test('allows deleting an appointment', async () => {
        // Render the AppointmentView component with loaded appointments
        await act(async () => {
            render(
                <UserContext.Provider value={{ account: mockAccount, loading: false }}>
                    <AppointmentView />
                </UserContext.Provider>
            );
        });

        // Wait for the appointments to be loaded
        await waitFor(() => {
            expect(screen.getByText('Buddy')).toBeInTheDocument();
        });

        await act(async () => {
            fireEvent.click(screen.getAllByText('Cancel Appointment')[0]);
        });
        
        // Wait for the appointment to be deleted
        await waitFor(() => {
            expect(screen.queryByText('Buddy')).not.toBeInTheDocument();
        });
    });
});
