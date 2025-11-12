import { render, screen, fireEvent } from '@testing-library/react';
import AppointmentDate from '../components/AppointmentDate';

const mockPrevStep = jest.fn();
const mockNextStep = jest.fn();
const mockHandleChange = jest.fn();
const formData = {
  date: '2024-09-30',
  timeSlot: '10:00 AM - 11:00 AM',
};

describe('AppointmentDate Component', () => {
  test('renders Appointment Date & Time form', () => {
    render(
      <AppointmentDate
        prevStep={mockPrevStep}
        nextStep={mockNextStep}
        handleChange={mockHandleChange}
        formData={formData}
      />
    );

    //Check if the sub-heading is rendered correctly
    const subHeading = screen.getByText(/Appointment Date & Time/i);
    expect(subHeading).toBeInTheDocument();

    // Check if the date input is rendered with the correct value
    const dateInput = screen.getByLabelText(/Select Date/i);
    expect(dateInput).toBeInTheDocument();
    expect(dateInput.value).toBe('2024-09-30');

    // Check if the time slot select is rendered with the correct value
    const timeSlotSelect = screen.getByLabelText(/Select Time Slot/i);
    expect(timeSlotSelect).toBeInTheDocument();
    expect(timeSlotSelect.value).toBe('10:00 AM - 11:00 AM');
  });

  test('handles date change', () => {
    render(
      <AppointmentDate
        prevStep={mockPrevStep}
        nextStep={mockNextStep}
        handleChange={mockHandleChange}
        formData={formData}
      />
    );

    // Simulate changing the date
    const dateInput = screen.getByLabelText(/Select Date/i);
    fireEvent.change(dateInput, { target: { value: '2024-10-01' } });

    // Check if handleChange was called with the correct value
    expect(mockHandleChange).toHaveBeenCalledWith('date');
  });

  test('handles time slot change', () => {
    render(
      <AppointmentDate
        prevStep={mockPrevStep}
        nextStep={mockNextStep}
        handleChange={mockHandleChange}
        formData={formData}
      />
    );

    // Simulate changing the time slot
    const timeSlotSelect = screen.getByLabelText(/Select Time Slot/i);
    fireEvent.change(timeSlotSelect, { target: { value: '12:00 PM - 01:00 PM' } });

    // Check if handleChange was called with the correct value
    expect(mockHandleChange).toHaveBeenCalledWith('timeSlot');
  });

  test('triggers prevStep and nextStep when buttons are clicked', () => {
    render(
      <AppointmentDate
        prevStep={mockPrevStep}
        nextStep={mockNextStep}
        handleChange={mockHandleChange}
        formData={formData}
      />
    );

    // Simulate clicking the Previous button
    fireEvent.click(screen.getByText(/Previous/i));
    expect(mockPrevStep).toHaveBeenCalled();

    // Simulate clicking the Next button
    fireEvent.click(screen.getByText(/Next/i));
    expect(mockNextStep).toHaveBeenCalled();
  });
});
