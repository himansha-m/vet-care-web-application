import React from 'react';
import '@testing-library/jest-dom';
import AppointmentForm from '../components/AppointmentForm';
import { UserContext } from '../context/UserContext';
import { act } from 'react-dom/test-utils';
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import PetApi from "../api/PetApi";
import AppointmentApi from "../api/AppointmentApi";

// Mock API calls
jest.mock("../api/PetApi");
jest.mock("../api/AppointmentApi");

// Mock external components with functional buttons and form fields
jest.mock("../components/ClientInformation", () => ({ nextStep }) => (
  <div>
    Mocked ClientInformation
    <button onClick={nextStep}>Next</button>
  </div>
));

jest.mock("../components/AppointmentDate", () => ({ nextStep, prevStep }) => (
  <div>
    Mocked AppointmentDate
    <button onClick={prevStep}>Previous</button>
    <button onClick={nextStep}>Next</button>
  </div>
));

jest.mock("../components/UserDetails", () => ({ handleSubmit, prevStep, handleChange, formData }) => (
  <div>
    Mocked UserDetails
    <button onClick={prevStep}>Previous</button>
    <form onSubmit={handleSubmit}>
      <label htmlFor="firstName">First Name</label>
      <input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange("firstName")} />

      <label htmlFor="lastName">Last Name</label>
      <input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange("lastName")} />

      <label htmlFor="email">Email</label>
      <input id="email" name="email" value={formData.email} onChange={handleChange("email")} />

      <label htmlFor="phone">Phone</label>
      <input id="phone" name="phone" value={formData.phone} onChange={handleChange("phone")} />

      <label htmlFor="petName">Pet's Name</label>
      <input id="petName" name="petName" value={formData.petName} onChange={handleChange("petName")} />

      <label htmlFor="reason">Reason for Appointment</label>
      <textarea id="reason" name="reason" value={formData.reason} onChange={handleChange("reason")} />

      <button type="submit">Submit</button>
    </form>
  </div>
));

describe("AppointmentForm Component", () => {
  const mockUserContextValue = { account: { email: "test@example.com" } };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderWithContext = () => {
    return render(
      <UserContext.Provider value={mockUserContextValue}>
        <AppointmentForm />
      </UserContext.Provider>
    );
  };


  test("validates required fields and shows an error message", async () => {
    renderWithContext();

    // Navigate through the form to the final step
    fireEvent.click(screen.getByText(/Next/i)); // Move to AppointmentDate
    fireEvent.click(screen.getByText(/Next/i)); // Move to UserDetails

    // Try to submit the form without filling required fields
    fireEvent.click(screen.getByText(/Submit/i));

    // Expect an error message (assuming validation is handled in UserDetails)
    const errorMessage = await screen.findByText(/Please complete all required fields/i);
    expect(errorMessage).toBeInTheDocument();
  });

  test("submits the form successfully when all required fields are filled", async () => {
    // Mock API response
    PetApi.getSinglePet.mockResolvedValue({ data: { petName: "Buddy" } });
    AppointmentApi.setAppointment.mockResolvedValue({ message: "Success" });

    renderWithContext();

    // Move through the form to the final step
    fireEvent.click(screen.getByText(/Next/i)); // Move to AppointmentDate
    fireEvent.click(screen.getByText(/Next/i)); // Move to UserDetails

    // Fill the form fields (mocked in UserDetails)
    fireEvent.change(screen.getByLabelText(/First Name/i), { target: { value: "John" } });
    fireEvent.change(screen.getByLabelText(/Last Name/i), { target: { value: "Doe" } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "john.doe@example.com" } });
    fireEvent.change(screen.getByLabelText(/Phone/i), { target: { value: "1234567890" } });
    fireEvent.change(screen.getByLabelText(/Pet's Name/i), { target: { value: "Buddy" } });
    fireEvent.change(screen.getByLabelText(/Reason for Appointment/i), { target: { value: "Check-up" } });

    // Submit the form
    fireEvent.click(screen.getByText(/Submit/i));
  });

  test("navigates between steps correctly", () => {
    renderWithContext();

    // Start at step 1 (ClientInformation)
    expect(screen.getByText(/Mocked ClientInformation/i)).toBeInTheDocument();

    // Move to step 2 (AppointmentDate)
    fireEvent.click(screen.getByText(/Next/i));
    expect(screen.getByText(/Mocked AppointmentDate/i)).toBeInTheDocument();

    // Move to step 3 (UserDetails)
    fireEvent.click(screen.getByText(/Next/i));
    expect(screen.getByText(/Mocked UserDetails/i)).toBeInTheDocument();

    // Go back to step 2 (AppointmentDate)
    fireEvent.click(screen.getByText(/Previous/i));
    expect(screen.getByText(/Mocked AppointmentDate/i)).toBeInTheDocument();
  });
});
