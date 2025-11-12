import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import Registration from '../components/Registration';
import AccountApi from '../api/AccountApi';
import { act } from 'react';

// Mock the AccountApi
jest.mock('../api/AccountApi');

describe('Registration Component', () => {
    const setAccount = jest.fn();
    const account = null;

    const renderComponent = () => {
        render(
            <Router>
                <UserContext.Provider value={{ setAccount, account }}>
                    <Registration />
                </UserContext.Provider>
            </Router>
        );
    };

    test('renders the registration form', () => {
        renderComponent();
        expect(screen.getByText(/Register your Account/i)).toBeInTheDocument();
        expect(screen.getByLabelText('Full Name')).toBeInTheDocument();
        expect(screen.getByLabelText('Username')).toBeInTheDocument();
        expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
        expect(screen.getByLabelText('Password')).toBeInTheDocument();
        expect(screen.getByLabelText('Confirm Password')).toBeInTheDocument();
    });

    test('handles input changes', () => {
        renderComponent();
        const nameInput = screen.getByLabelText('Full Name');
        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        expect(nameInput.value).toBe('John Doe');
    });

    test('shows alert when passwords do not match', () => {
        renderComponent();
        jest.spyOn(window, 'alert').mockImplementation(() => {});

        const passwordInput = screen.getByLabelText('Password');
        const confirmPasswordInput = screen.getByLabelText('Confirm Password');
        const registerButton = screen.getByRole('button', { name: /Register/i });

        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        fireEvent.change(confirmPasswordInput, { target: { value: 'password456' } });
        fireEvent.click(registerButton);

        expect(window.alert).toHaveBeenCalledWith('Passwords do not match!');
    });

    test('calls AccountApi.registerAccount on successful registration', async () => {
        renderComponent();
        AccountApi.registerAccount.mockResolvedValue({ id: 1, name: 'John Doe' });

        const nameInput = screen.getByLabelText('Full Name');
        const usernameInput = screen.getByLabelText('Username');
        const emailInput = screen.getByLabelText('Email Address');
        const passwordInput = screen.getByLabelText('Password');
        const confirmPasswordInput = screen.getByLabelText('Confirm Password');
        const registerButton = screen.getByRole('button', { name: /Register/i });

        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(usernameInput, { target: { value: 'johndoe' } });
        fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } });
        fireEvent.click(registerButton);

        expect(AccountApi.registerAccount).toHaveBeenCalledWith({
            name: 'John Doe',
            email: 'john@example.com',
            username: 'johndoe',
            password: 'password123',
        });
    });

    test('shows alert on registration failure', async () => {
        renderComponent();
        jest.spyOn(window, 'alert').mockImplementation(() => {});
        AccountApi.registerAccount.mockRejectedValue(new Error('Registration failed'));

        const nameInput = screen.getByLabelText('Full Name');
        const usernameInput = screen.getByLabelText('Username');
        const emailInput = screen.getByLabelText('Email Address');
        const passwordInput = screen.getByLabelText('Password');
        const confirmPasswordInput = screen.getByLabelText('Confirm Password');
        const registerButton = screen.getByRole('button', { name: /Register/i });

        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(usernameInput, { target: { value: 'johndoe' } });
        fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } });
        fireEvent.click(registerButton);

        await screen.findByText(/Register your Account/i); // Wait for re-render

        expect(window.alert).toHaveBeenCalledWith('Registration failed. Please try again.');
    });
});
