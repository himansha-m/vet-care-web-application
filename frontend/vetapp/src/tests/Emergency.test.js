import React from 'react';
import { render, screen } from '@testing-library/react';
import Emergency from '../components/Emergency';

describe('Emergency Component', () => {
    test('renders the banner section with correct text', () => {
        render(<Emergency />);
        // Check if the banner text is rendered
        const bannerText = screen.getByText(/Emergency Vet/i);
        expect(bannerText).toBeInTheDocument();
    });

    test('renders the standard hours section with correct heading', () => {
        render(<Emergency />);
        // Check if the standard hours heading is rendered
        const standardHoursHeading = screen.getByText(/Standard Hours Vet Emergency/i);
        expect(standardHoursHeading).toBeInTheDocument();
    });

    test('renders the address and phone number in the standard hours section', () => {
        render(<Emergency />);
        // Check if the address and phone number are rendered
        const address = screen.getByText(/124 La Trobe Street, Melbourne, 3000, VIC/i);
        const phone = screen.getByText(/\(03\) 1234 5678/i);
        expect(address).toBeInTheDocument();
        expect(phone).toBeInTheDocument();
    });

    test('renders the after-hours emergency clinics section with correct heading', () => {
        render(<Emergency />);
        // Check if the after-hours emergency clinics heading is rendered
        const afterHoursHeading = screen.getByText(/After-Hours Emergency Clinics/i);
        expect(afterHoursHeading).toBeInTheDocument();
    });

    test('renders the what to do in an emergency section with correct heading', () => {
        render(<Emergency />);
        // Check if the what to do in an emergency heading is rendered
        const whatToDoHeading = screen.getByRole('heading', { level: 2, name: /What to Do in an Emergency/i });
        expect(whatToDoHeading).toBeInTheDocument();
    });

    test('renders the emergency buttons with correct text', () => {
        render(<Emergency />);
        // Check if the emergency buttons are rendered
        const afterHoursButton = screen.getByRole('link', { name: /After Hours Emergency/i });
        const whatToDoButton = screen.getByRole('link', { name: /What to Do in an Emergency/i });
        expect(afterHoursButton).toBeInTheDocument();
        expect(whatToDoButton).toBeInTheDocument();
    });

    test('renders the clinic information correctly', () => {
        render(<Emergency />);
        // Check if the clinic information is rendered
        const clinic1 = screen.getByText(/CARE Centre for Animal Referral & Emergency COLLINGWOOD/i);
        const clinic2 = screen.getByText(/Animal Referral Hospital ESSENDON/i);
        const clinic3 = screen.getByText(/Advanced Vetcare KENSINGTON/i);
        expect(clinic1).toBeInTheDocument();
        expect(clinic2).toBeInTheDocument();
        expect(clinic3).toBeInTheDocument();
    });

    test('renders the Google Maps iframes correctly', () => {
        render(<Emergency />);
        // Check if the Google Maps iframes are rendered
        const iframes = screen.getAllByTitle(/CARE Centre for Animal Referral & Emergency COLLINSWOOD|Animal Referral Hospital ESSENDON|Advanced Vetcare KENSINGTON/i);
        expect(iframes.length).toBe(3);
    });
});