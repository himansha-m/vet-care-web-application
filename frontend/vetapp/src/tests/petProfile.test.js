import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import PetProfile from '../components/petProfile';
import { UserContext } from '../context/UserContext';
import PetApi from '../api/PetApi';
import { useParams, useNavigate } from 'react-router-dom';

// Mock the useParams and useNavigate hooks
jest.mock('react-router-dom', () => ({
  useParams: jest.fn(),
  useNavigate: jest.fn(),
}));

// Mock the PetApi
jest.mock('../api/PetApi');

describe('PetProfile Component', () => {
  const account = { id: 1, name: 'Test Account' };
  const mockPet = {
    name: 'Buddy',
    age: 5,
    weight: 12.5,
    breed: 'Golden Retriever',
    dateOfBirth: '2018-01-01T00:00:00Z',
    imageUrl: 'https://example.com/buddy.jpg',
  };

  beforeEach(() => {
    // Mock the useParams hook to return a specific pet_id
    useParams.mockReturnValue({ pet_id: '123' });
    
      window.alert = jest.fn();
       PetApi.getSinglePet.mockResolvedValue({ data: mockPet });
  });

  it('fetches and displays the pet details correctly', async () => {
    render(
      <UserContext.Provider value={{ Account: account }}>
        <PetProfile />
      </UserContext.Provider>
    );

    // Ensure the API call is made
    await waitFor(() => {
      expect(PetApi.getSinglePet).toHaveBeenCalledWith('123');
    });

    // Check if the pet details are displayed
    await waitFor(() => {
      expect(screen.getByText(/Buddy/i)).toBeInTheDocument();
      expect(screen.getByText(/Age: 5/i)).toBeInTheDocument();
      expect(screen.getByText(/Weight: 12.5 kg/i)).toBeInTheDocument();
      expect(screen.getByText(/Golden Retriever/i)).toBeInTheDocument();
      expect(screen.getByText(/1\/1\/2018/i)).toBeInTheDocument();
    });

    // Check if the image is rendered
    const imgElement = screen.getByAltText('Buddy');
    expect(imgElement).toBeInTheDocument();
    expect(imgElement).toHaveAttribute('src', 'https://example.com/buddy.jpg');
  });

  it('triggers the correct actions on button clicks', async () => {
    render(
      <UserContext.Provider value={{ Account: account }}>
        <PetProfile />
      </UserContext.Provider>
    );

    // Wait until the pet name is rendered
    await waitFor(() => {
      expect(screen.getByText(/Buddy/i)).toBeInTheDocument();
    });

    // Simulate the user clicking on "View History"
    const historyButton = screen.getByText('View History');
    fireEvent.click(historyButton);
    expect(window.alert).toHaveBeenCalledWith('Viewing history for Buddy');

    // Simulate the user clicking on "View Prescription"
    const prescriptionButton = screen.getByText('View Prescription');
    fireEvent.click(prescriptionButton);
    expect(window.alert).toHaveBeenCalledWith('Viewing prescription for Buddy');
  });

  it('contains a "Book Appointment" button with a link', async () => {
    const mockNavigate = jest.fn();
    useNavigate.mockReturnValue(mockNavigate);

    render(
      <UserContext.Provider value={{ Account: account }}>
        <PetProfile />
      </UserContext.Provider>
    );
    

    // Check if the "Book Appointment" button is rendered
    const bookButton = screen.getByText('Book Appointment');
    fireEvent.click(bookButton);
    expect(mockNavigate).toHaveBeenCalledWith('/book-online');
  });
});
