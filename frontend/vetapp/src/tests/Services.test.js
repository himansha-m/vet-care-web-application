import { render, screen } from '@testing-library/react';
import { act } from 'react';
import Services from '../components/Services';

// Mock images to prevent issues during testing
jest.mock('../images/vet_and_dog.jpg', () => 'vet_and_dog.jpg');
jest.mock('../images/consultation.jpg', () => 'consultation.jpg');
jest.mock('../images/vaccination.jpg', () => 'vaccination.jpg');
jest.mock('../images/dental_care.jpg', () => 'dental_care.jpg');
jest.mock('../images/diagnostics.jpg', () => 'diagnostics.jpg');
jest.mock('../images/flea_tick.jpg', () => 'flea_tick.jpg');
jest.mock('../images/microchipping.jpg', () => 'microchipping.jpg');
jest.mock('../images/surgery.jpg', () => 'surgery.jpg');
jest.mock('../images/desexing.png', () => 'desexing.png');
jest.mock('../images/prescription_diet.jpg', () => 'prescription_diet.jpg');
jest.mock('../images/behavioral_training.jpg', () => 'behavioral_training.jpg');
jest.mock('../images/daycare.jpg', () => 'daycare.jpg');
jest.mock('../images/physical_therapy.jpg', () => 'physical_therapy.jpg');
jest.mock('../images/pregnancy.jpg', () => 'pregnancy.jpg');
jest.mock('../images/ophthamology.jpg', () => 'ophthamology.jpg');
jest.mock('../images/euthanasia.jpg', () => 'euthanasia.jpg');

test('renders Services component and checks for main elements', async () => {
  // Wrapping rendering in act in case of any asynchronous operations
  await act(async () => {
    render(<Services />);
  });

  // Check if the main heading is present using getByRole
  const mainHeading = screen.getByRole('heading', { level: 1, name: /Services/i });
  expect(mainHeading).toBeInTheDocument();

  // Check if the subheading is present
  const subHeading = screen.getByRole('heading', { level: 2, name: /Comprehensive Care for Your Pets/i });
  expect(subHeading).toBeInTheDocument();

  // Check if the other subheading is present
  const otherSubHeading = screen.getByRole('heading', { level: 2, name: /Our Services/i });
  expect(otherSubHeading).toBeInTheDocument();

  // Check if service names is rendered
  const services = [
    "Consultations",
    "Vaccinations",
    "Dental Care",
    "Diagnostics",
    "Flea and Tick Control",
    "Microchip",
    "Surgery",
    "Desexing",
    "Prescription Diets and Medications",
    "Behavioral Training",
    "Boarding and Daycare",
    "Rehabilitation and Physical Therapy",
    "Breeding and Pregnancy Care",
    "Ophthalmology",
    "End-of-Life Care"
  ];

  services.forEach(service => {
    const serviceElement = screen.getByText(service);
    expect(serviceElement).toBeInTheDocument();
  });

  // Check if the call to action section is rendered
  const ctaHeading = screen.getByRole('heading', { level: 2, name: /Ready to book a service for your pet?/i });
  expect(ctaHeading).toBeInTheDocument();

  const ctaDescriptionElement = screen.getByText(/Schedule an appointment with our expert veterinarians today\./i);
  expect(ctaDescriptionElement).toBeInTheDocument();

  const bookButton = screen.getByText(/Book an Appointment/i);
  expect(bookButton).toBeInTheDocument();
});
