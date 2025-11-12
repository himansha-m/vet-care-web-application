import { render, waitFor } from '@testing-library/react';
import { UserContext, UserProvider } from '../context/UserContext';
import AccountApi from '../api/AccountApi';
import { useContext } from 'react';

// Mock localStorage
beforeEach(() => {
  Storage.prototype.getItem = jest.fn(() => 'testuser');
  Storage.prototype.setItem = jest.fn();
  Storage.prototype.removeItem = jest.fn();
});

afterEach(() => {
  jest.clearAllMocks();
});

// Mock the AccountApi
jest.mock('../api/AccountApi', () => ({
  getAccountByUsername: jest.fn(),
}));

// Create a test consumer component for the context
const TestComponent = () => {
  const { username, account, loading } = useContext(UserContext);

  if (loading) return <div>Loading...</div>;
  return (
    <div>
      <p>Username: {username}</p>
      <p>Account Name: {account ? account.name : 'No Account'}</p>
    </div>
  );
};

test('renders UserProvider and provides context values', async () => {
  const mockAccount = { name: 'John Doe' };

  // Mock the API response
  AccountApi.getAccountByUsername.mockResolvedValue(mockAccount);

  const { getByText } = render(
    <UserProvider>
      <TestComponent />
    </UserProvider>
  );

  // Verify loading state is initially shown
  expect(getByText(/Loading.../i)).toBeInTheDocument();

  // Wait for the account to be fetched
  await waitFor(() => expect(getByText(/Username: testuser/i)).toBeInTheDocument());
  await waitFor(() => expect(getByText(/Account Name: John Doe/i)).toBeInTheDocument());

  // Ensure the API was called with the correct argument
  expect(AccountApi.getAccountByUsername).toHaveBeenCalledWith('testuser');
});

test('handles API failure and sets account to null', async () => {
  // Mock the API failure
  AccountApi.getAccountByUsername.mockRejectedValue(new Error('API Error'));

  const { getByText } = render(
    <UserProvider>
      <TestComponent />
    </UserProvider>
  );

  // Verify loading state is initially shown
  expect(getByText(/Loading.../i)).toBeInTheDocument();

  // Wait for the error handling and check the account is not set
  await waitFor(() => expect(getByText(/Username: testuser/i)).toBeInTheDocument());
  await waitFor(() => expect(getByText(/Account Name: No Account/i)).toBeInTheDocument());
});
