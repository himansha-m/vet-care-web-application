import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import Header from '../components/Header';

describe('Header Component', () => {
    const renderHeader = (account = null) => {
        const setAccount = jest.fn();
        render(
            <UserContext.Provider value={{ account, setAccount }}>
                <Router>
                    <Header />
                </Router>
            </UserContext.Provider>
        );
        return { setAccount };
    };

    test('renders logo and navigation links', () => {
        renderHeader();
        expect(screen.getByAltText('VetCare Logo')).toBeInTheDocument();
        expect(screen.getByText('Home')).toBeInTheDocument();
        expect(screen.getByText('Services')).toBeInTheDocument();
        expect(screen.getByText('About Us')).toBeInTheDocument();
        expect(screen.getByText('Emergency')).toBeInTheDocument();
    });

    test('shows Login/SignUp when no account is present', () => {
        renderHeader();
        expect(screen.getByText('Login/SignUp')).toBeInTheDocument();
    });

    test('shows account name when account is present', () => {
        renderHeader({ name: 'John Doe' });
        expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    test('opens dropdown on mouse enter and closes on mouse leave', async () => {
        renderHeader({ name: 'John Doe' });

        const accountElement = screen.getByText('John Doe');
        fireEvent.mouseEnter(accountElement);

        await waitFor(() => {
            expect(screen.getByText('My Profile')).toBeInTheDocument();
        });

        fireEvent.mouseLeave(accountElement);

        await waitFor(() => {
            expect(screen.queryByText('My Profile')).not.toBeInTheDocument();
        });
    });

    test('logs out user on clicking Sign out', async () => {
        const { setAccount } = renderHeader({ name: 'John Doe' });

        const accountElement = screen.getByText('John Doe');
        fireEvent.mouseEnter(accountElement);

        await waitFor(() => {
            expect(screen.getByText('Sign out')).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText('Sign out'));

        expect(setAccount).toHaveBeenCalledWith(null);
        expect(localStorage.getItem('username')).toBeNull();
    });
});