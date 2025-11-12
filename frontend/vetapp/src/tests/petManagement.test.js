import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import PetManagement from '../components/petManagement';
import { UserContext } from '../context/UserContext';
import { BrowserRouter as Router } from 'react-router-dom';
import PetApi from '../api/PetApi';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';

// Mock Firebase functions
jest.mock('firebase/storage', () => ({
    getStorage: jest.fn(() => 'mockStorage'),
    getDownloadURL: jest.fn(),
    ref: jest.fn(),
    uploadBytes: jest.fn(),
}));

// Mock PetApi functions
jest.mock('../api/PetApi', () => ({
  createPet: jest.fn(),
  getUserPets: jest.fn(),
}));

const mockAccount = { id: 1 };

const renderComponent = () => {
  return render(
    <UserContext.Provider value={{ account: mockAccount }}>
      <Router>
        <PetManagement />
      </Router>
    </UserContext.Provider>
  );
};

describe('PetManagement Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  

  test('opens modal when "Add New Pets" button is clicked', () => {
    renderComponent();
    fireEvent.click(screen.getByText('Add New Pets'));
    expect(screen.getByText('Add New Pet')).toBeInTheDocument();
  });

  test('handles input changes correctly', () => {
    renderComponent();
    fireEvent.click(screen.getByText('Add New Pets'));

    const nameInput = screen.getByLabelText('Name');
    fireEvent.change(nameInput, { target: { value: 'Buddy' } });
    expect(nameInput.value).toBe('Buddy');

    const ageInput = screen.getByLabelText('Age');
    fireEvent.change(ageInput, { target: { value: '5' } });
    expect(ageInput.value).toBe('5');
  });

  

  test('fetches and displays user pets on mount', async () => {
    const mockPets = [
      { id: 1, name: 'Buddy', breed: 'Golden Retriever', imageUrl: 'mockUrl' },
    ];
    PetApi.getUserPets.mockResolvedValueOnce({ data: mockPets });

    renderComponent();

    // Assert that user pets are fetched and displayed
    await waitFor(() => {
      expect(PetApi.getUserPets).toHaveBeenCalledWith(mockAccount.id);
      expect(screen.getByText('Buddy')).toBeInTheDocument();
      expect(screen.getByText('Golden Retriever')).toBeInTheDocument();
    });
  });
});
