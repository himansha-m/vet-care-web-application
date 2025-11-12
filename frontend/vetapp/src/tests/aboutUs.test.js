import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AboutUs from '../components/AboutUs';

describe('AboutUs Component', () => {
    test('renders the banner section with correct text', () => {
        render(<AboutUs />);
        // Check if the banner text is rendered
        const bannerText = screen.getByText(/About Us/i);
        expect(bannerText).toBeInTheDocument();
    });

    test('renders the "Who Are We?" section with correct heading', () => {
        render(<AboutUs />);
        // Check if the "Who Are We?" heading is rendered
        const whoAreWeHeading = screen.getByText(/Who Are We\?/i);
        expect(whoAreWeHeading).toBeInTheDocument();
    });

    test('renders the "Meet The Team" button', () => {
        render(<AboutUs />);
        // Check if the "Meet The Team" button is rendered
        const meetTheTeamButton = screen.getByText(/Meet The Team/i);
        expect(meetTheTeamButton).toBeInTheDocument();
    });

    test('renders the "Contact Us" button', () => {
        render(<AboutUs />);
        // Check if the "Contact Us" button is rendered
        const contactUsButton = screen.getByText(/Contact Us/i);
        expect(contactUsButton).toBeInTheDocument();
    });

    test('renders the cat image', () => {
        render(<AboutUs />);
        // Check if the cat image is rendered
        const catImage = screen.getByAltText(/Cat/i);
        expect(catImage).toBeInTheDocument();
    });

    test('renders the team section with correct heading', () => {
        render(<AboutUs />);
        // Check if the team section heading is rendered
        const teamHeading = screen.getByText(/Our dedicated team is always here for your pets./i);
        expect(teamHeading).toBeInTheDocument();
    });

    test('renders team members with correct names and roles', () => {
        render(<AboutUs />);
        // Check if all team members are rendered with correct names and roles
        const teamMembers = [
            { name: 'Dr Paul May', role: 'Veterinarian' },
            { name: 'Dr Ellie', role: 'Veterinarian' },
            { name: 'Dr Olivia', role: 'Veterinarian' },
            { name: 'Dr Lucie', role: 'Veterinarian' },
        ];

        teamMembers.forEach(member => {
            const nameElement = screen.getByText(member.name);
            expect(nameElement).toBeInTheDocument();
        });
        const roleElements = screen.getAllByText('Veterinarian');
        expect(roleElements).toHaveLength(4);
    });
});
