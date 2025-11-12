import { render, screen } from '@testing-library/react';
import Appointment from '../components/Appointment';
import AppointmentForm from '../components/AppointmentForm';

jest.mock('../components/AppointmentForm', () => () => <div>Mocked Appointment Form</div>);

describe('Appointment Component', () => {
  test('renders the appointment title', () => {
    render(<Appointment />);

    // Check if the title is rendered
    const titleElement = screen.getByText(/Book Appointment/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders the AppointmentForm component', () => {
    render(<AppointmentForm />);

    // Check if the AppointmentForm component is rendered
    const formElement = screen.getByText(/Mocked Appointment Form/i);
    expect(formElement).toBeInTheDocument();
  });
});
