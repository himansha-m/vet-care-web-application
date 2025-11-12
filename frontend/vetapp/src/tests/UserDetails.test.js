import { render, screen, fireEvent } from '@testing-library/react';
import UserDetails from '../components/UserDetails'; // Adjust the path if needed

// Mock functions for prevStep and handleSubmit
const mockPrevStep = jest.fn();
const mockHandleChange = jest.fn();
const mockHandleSubmit = jest.fn();

// Mock form data
const formData = {
  date: '2024-09-22',
  timeSlot: '10:00 AM',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '1234567890',
  petName: 'Fluffy',
  reason: 'Check-up',
};

test('renders UserDetails component with form fields', () => {
  render(
    <UserDetails
      prevStep={mockPrevStep}
      handleChange={mockHandleChange}
      formData={formData}
      handleSubmit={mockHandleSubmit}
    />
  );

  // Check if the date and time slot are displayed
  expect(screen.getByText(`${formData.date}, ${formData.timeSlot}`)).toBeInTheDocument();

  // Check if the sub-heading is rendered
  expect(screen.getByText(/Personal Details/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/First Name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Last Name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Phone Number/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Pet's Name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Reason/i)).toBeInTheDocument();

  // Check if the form fields are rendered correctly
  expect(screen.getByPlaceholderText(/Enter your first name/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Enter your last name/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Enter your email/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Enter your phone number/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Enter your pet's name/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Please briefly explain the reason/i)).toBeInTheDocument();

  // Check if the "Previous" and "Submit" buttons are rendered
  expect(screen.getByText(/Previous/i)).toBeInTheDocument();
  expect(screen.getByText(/Submit/i)).toBeInTheDocument();
});

test('handles form interactions', () => {
  render(
    <UserDetails
      prevStep={mockPrevStep}
      handleChange={mockHandleChange}
      formData={formData}
      handleSubmit={mockHandleSubmit}
    />
  );

  // Simulate typing in the first name input
  const firstNameInput = screen.getByPlaceholderText(/Enter your first name/i);
  fireEvent.change(firstNameInput, { target: { value: 'Jane' } });
  expect(mockHandleChange).toHaveBeenCalledWith('firstName');

  // Simulate typing in the last name input
  const lastNameInput = screen.getByPlaceholderText(/Enter your last name/i);
  fireEvent.change(lastNameInput, { target: { value: 'Mary' } });
  expect(mockHandleChange).toHaveBeenCalledWith('lastName');

  // Simulate typing in the email address input
  const emailAddressInput = screen.getByPlaceholderText(/Enter your email/i);
  fireEvent.change(emailAddressInput, { target: { value: 'jane@example.com' } });
  expect(mockHandleChange).toHaveBeenCalledWith('email');

  // Simulate typing in the phone number input
  const phoneNumberInput = screen.getByPlaceholderText(/Enter your phone number/i);
  fireEvent.change(phoneNumberInput, { target: { value: '0123456789' } });
  expect(mockHandleChange).toHaveBeenCalledWith('phone');

  // Simulate typing in the pet's name input
  const petNameInput = screen.getByPlaceholderText(/Enter your pet's name/i);
  fireEvent.change(petNameInput, { target: { value: 'Phil' } });
  expect(mockHandleChange).toHaveBeenCalledWith('petName');

  // Simulate typing in the reason input
  const reasonInput = screen.getByPlaceholderText(/Please briefly explain the reason/i);
  fireEvent.change(reasonInput, { target: { value: 'Sick' } });
  expect(mockHandleChange).toHaveBeenCalledWith('reason');
  
  // Simulate clicking the "Previous" button
  const previousButton = screen.getByText(/Previous/i);
  fireEvent.click(previousButton);
  expect(mockPrevStep).toHaveBeenCalled();

  // Simulate clicking the "Submit" button
  const submitButton = screen.getByText(/Submit/i);
  fireEvent.click(submitButton);
  expect(mockHandleSubmit).toHaveBeenCalled();
});
