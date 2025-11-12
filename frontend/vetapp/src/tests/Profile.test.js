import { render, screen, fireEvent } from '@testing-library/react';
import Profile from '../components/Profile';
import { UserContext } from '../context/UserContext';

describe('Profile Component', () => {
  const mockUserContextValue = {
    account: {
      username: 'JohnSmith',
      email: 'john.smith@example.com',
      name: 'John Smith',
    },
  };

  const mockEmptyContextValue = {
    account: null,
  };

  const renderWithContext = (contextValue) => {
    return render(
      <UserContext.Provider value={contextValue}>
        <Profile />
      </UserContext.Provider>
    );
  };

  test('renders Profile component correctly', () => {
    renderWithContext(mockUserContextValue);

    // Check if profile heading is displayed
    expect(screen.getByText('My Profile')).toBeInTheDocument();

    // Check if the buttons are displayed
    expect(screen.getByText('Cancel')).toBeInTheDocument();
    expect(screen.getByText('Edit')).toBeInTheDocument();

    // Check if the input fields are rendered with correct labels
    expect(screen.getByLabelText(/Username/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Name/)).toBeInTheDocument();
  });

  test('renders loading state when account is unavailable', () => {
    renderWithContext(mockEmptyContextValue);

    // Check if loading text appears in place of user data
    expect(screen.getByLabelText(/Username/)).toHaveValue('Loading...');
    expect(screen.getByLabelText(/Email/)).toHaveValue('Loading...');
    expect(screen.getByLabelText(/Name/)).toHaveValue('Loading...');
  });

  test('clicks Edit and Cancel buttons', () => {
    renderWithContext(mockUserContextValue);

    // Check if Edit button is displayed initially
    const editButton = screen.getByText(/Edit/i);
    expect(editButton).toBeInTheDocument();

    // Simulate clicking the Edit button
    fireEvent.click(editButton);

    // Check that the button changes to Save after clicking Edit
    expect(screen.getByText(/Save/i)).toBeInTheDocument();

    // Find the Cancel button and simulate a click
    const cancelButton = screen.getByText(/Cancel/i);
    fireEvent.click(cancelButton);

    // Ensure the Edit button is back
    expect(screen.getByText(/Edit/i)).toBeInTheDocument();
  });
});