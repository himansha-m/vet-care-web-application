package au.edu.rmit.sept.webapp;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import org.junit.jupiter.api.Test;

import au.edu.rmit.sept.webapp.models.Appointment;
import au.edu.rmit.sept.webapp.models.Pet;

class AppointmentTests {

    @Test
    public void testDefaultConstructor() {
        Appointment appointment = new Appointment();
        assertNull(appointment.getAppointmentId());
        assertNull(appointment.getPet());
        assertNull(appointment.getAppointmentType());
        assertNull(appointment.getVetPreference());
        assertNull(appointment.getDate());
        assertNull(appointment.getTime());
        assertNull(appointment.getEmail());
        assertNull(appointment.getPhone());
        assertNull(appointment.getFirstName());
        assertNull(appointment.getLastName());
        assertNull(appointment.getReason());
    }

    @Test
    public void testParameterizedConstructor() {
        Pet pet = new Pet(); // Assuming Pet class has a default constructor
        Appointment appointment = new Appointment(1L, pet, "Checkup", "Dr. Smith", "2023-10-01", "10:00", "test@example.com", "1234567890", "John", "Doe", "Fluffy", "Routine checkup");

        assertEquals(1L, appointment.getAppointmentId());
        assertEquals(pet, appointment.getPet());
        assertEquals("Checkup", appointment.getAppointmentType());
        assertEquals("Dr. Smith", appointment.getVetPreference());
        assertEquals("2023-10-01", appointment.getDate());
        assertEquals("10:00", appointment.getTime());
        assertEquals("test@example.com", appointment.getEmail());
        assertEquals("1234567890", appointment.getPhone());
        assertEquals("John", appointment.getFirstName());
        assertEquals("Doe", appointment.getLastName());
        assertEquals("Routine checkup", appointment.getReason());
    }

    @Test
    public void testSettersAndGetters() {
        Appointment appointment = new Appointment();
        Pet pet = new Pet(); // Assuming Pet class has a default constructor

        appointment.setAppointmentId(1L);
        appointment.setPet(pet);
        appointment.setAppointmentType("Checkup");
        appointment.setVetPreference("Dr. Smith");
        appointment.setDate("2023-10-01");
        appointment.setTime("10:00");
        appointment.setEmail("test@example.com");
        appointment.setPhone("1234567890");
        appointment.setFirstName("John");
        appointment.setLastName("Doe");
        appointment.setReason("Routine checkup");

        assertEquals(1L, appointment.getAppointmentId());
        assertEquals(pet, appointment.getPet());
        assertEquals("Checkup", appointment.getAppointmentType());
        assertEquals("Dr. Smith", appointment.getVetPreference());
        assertEquals("2023-10-01", appointment.getDate());
        assertEquals("10:00", appointment.getTime());
        assertEquals("test@example.com", appointment.getEmail());
        assertEquals("1234567890", appointment.getPhone());
        assertEquals("John", appointment.getFirstName());
        assertEquals("Doe", appointment.getLastName());
        assertEquals("Routine checkup", appointment.getReason());
    }

    @Test
    public void testToString() {
        Pet pet = new Pet(); // Assuming Pet class has a default constructor
        Appointment appointment = new Appointment(1L, pet, "Checkup", "Dr. Smith", "2023-10-01", "10:00", "test@example.com", "1234567890", "John", "Doe", "Fluffy", "Routine checkup");

        String expected = "Appointment{appointmentId=1, pet=" + pet + ", appointmentType='Checkup', vetPreference='Dr. Smith', date='2023-10-01', time='10:00', email='test@example.com', phone='1234567890', firstName='John', lastName='Doe', reason='Routine checkup'}";
        assertEquals(expected, appointment.toString());
    }
}
