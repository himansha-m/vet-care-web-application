import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LandingPage from '../components/LandingPage';

beforeAll(() => {
    global.IntersectionObserver = class {
      constructor() {}
      observe() {
        return null;
      }
      unobserve() {
        return null;
      }
      disconnect() {
        return null;
      }
    };
  });

describe('LandingPage Component', () => {
    test('renders main heading', () => {
        render(<LandingPage />);
        const heading = screen.getByText(/All-In-One Pet Wellness/i);
        expect(heading).toBeInTheDocument();
    });

    test('renders subheading', () => {
        render(<LandingPage />);
        const subheading = screen.getByText(/Because Pet Care Should Be Pawsitively Easy/i);
        expect(subheading).toBeInTheDocument();
    });

    test('renders doctors section heading', () => {
        render(<LandingPage />);
        const doctorsHeading = screen.getByText(/See Our Doctors Nearby/i);
        expect(doctorsHeading).toBeInTheDocument();
    });

    test('renders key features section heading', () => {
        render(<LandingPage />);
        const featuresHeading = screen.getByText(/Key Features/i);
        expect(featuresHeading).toBeInTheDocument();
    });

    test('renders newsletter section heading', () => {
        render(<LandingPage />);
        const newsletterHeading = screen.getByText(/Signup For Our Newsletter/i);
        expect(newsletterHeading).toBeInTheDocument();
    });

    test('renders reviews section heading', () => {
        render(<LandingPage />);
        const reviewsHeading = screen.getByText(/Latest Reviews From Our Customers/i);
        expect(reviewsHeading).toBeInTheDocument();
    });

    test('renders review cards', () => {
        render(<LandingPage />);
        const reviewContents = [
            "Scheduling appointments has never been easier, we never miss a check-up!",
            "The 24/7 support is fantastic. We had an emergency late at night, and VetCare helped us find the nearest clinic immediately.",
            "I love how I can manage my pets' medication and appointments all in one place. The app makes everything so convenient, and my vet can easily update my pet's medical records!",
            "VetCare's app is user-friendly, and the customer service is top-notch. I highly recommend it to any pet owner.",
            "The health reminders help me keep track of all my pets' needs."
        ];

        reviewContents.forEach(content => {
            const review = screen.getByText(content);
            expect(review).toBeInTheDocument();
        });
    });
});