import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import Login from '../components/Login';
import AccountApi from '../api/AccountApi';

// Mock the AccountApi
jest.mock('../api/AccountApi');

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: () => mockNavigate,
}));

describe('Login Component', () => {
    const setAccount = jest.fn();

    beforeEach(() => {
        render(
            <UserContext.Provider value={{ setAccount, account: null }}>
                <Router>
                    <Login />
                </Router>
            </UserContext.Provider>
        );
    });

    test('renders login form', () => {
        expect(screen.getByText(/Sign In to Your Vetcare Account/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Username/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Password/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Sign In/i })).toBeInTheDocument();
        expect(screen.getByText(/Don't have an account\?/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Sign Up/i })).toBeInTheDocument();
    });

    test('handles input change', () => {
        const usernameInput = screen.getByPlaceholderText(/Username/i);
        const passwordInput = screen.getByPlaceholderText(/Password/i);

        fireEvent.change(usernameInput, { target: { value: 'testuser' } });
        fireEvent.change(passwordInput, { target: { value: 'password' } });

        expect(usernameInput.value).toBe('testuser');
        expect(passwordInput.value).toBe('password');
    });

    test('handles successful login', async () => {
        AccountApi.loginAccount.mockResolvedValue({ username: 'testuser' });
        AccountApi.getAccountByUsername.mockResolvedValue({ username: 'testuser' });

        const usernameInput = screen.getByPlaceholderText(/Username/i);
        const passwordInput = screen.getByPlaceholderText(/Password/i);
        const signInButton = screen.getByRole('button', { name: /Sign In/i });

        fireEvent.change(usernameInput, { target: { value: 'testuser' } });
        fireEvent.change(passwordInput, { target: { value: 'password' } });
        fireEvent.click(signInButton);

        await waitFor(() => {
            expect(AccountApi.loginAccount).toHaveBeenCalledWith({
                username: 'testuser',
                password: 'password',
            });
            expect(AccountApi.getAccountByUsername).toHaveBeenCalledWith('testuser');
            expect(setAccount).toHaveBeenCalledWith({ username: 'testuser' });
            expect(mockNavigate).toHaveBeenCalledWith('/');
        });
    });

    test('handles failed login', async () => {
        AccountApi.loginAccount.mockRejectedValue(new Error('Login failed'));

        const usernameInput = screen.getByPlaceholderText(/Username/i);
        const passwordInput = screen.getByPlaceholderText(/Password/i);
        const signInButton = screen.getByRole('button', { name: /Sign In/i });

        fireEvent.change(usernameInput, { target: { value: 'testuser' } });
        fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } });
        fireEvent.click(signInButton);

        await waitFor(() => {
            expect(AccountApi.loginAccount).toHaveBeenCalledWith({
                username: 'testuser',
                password: 'wrongpassword',
            });
            expect(screen.getByText(/Login failed. Please try again./i)).toBeInTheDocument();
        });
    });
});