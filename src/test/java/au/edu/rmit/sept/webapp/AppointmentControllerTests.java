package au.edu.rmit.sept.webapp;
import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;
import org.springframework.http.ResponseEntity;

import au.edu.rmit.sept.webapp.controllers.AppointmentController;
import au.edu.rmit.sept.webapp.models.Appointment;
import au.edu.rmit.sept.webapp.services.AppointmentService;


public class AppointmentControllerTests {

    @Mock
    private AppointmentService appointmentService;

    @InjectMocks
    private AppointmentController appointmentController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCreateAppointment() {
        Appointment appointment = new Appointment();
        when(appointmentService.save(any(Appointment.class))).thenReturn(appointment);

        ResponseEntity<Appointment> response = appointmentController.createAppointment(appointment);

        assertEquals(200, response.getStatusCodeValue());
        assertEquals(appointment, response.getBody());
        verify(appointmentService, times(1)).save(appointment);
    }

    @Test
    public void testGetAllAppointments() {
        List<Appointment> appointments = Arrays.asList(new Appointment(), new Appointment());
        when(appointmentService.findAll()).thenReturn(appointments);

        List<Appointment> result = appointmentController.getAllAppointments();

        assertEquals(2, result.size());
        assertEquals(appointments, result);
        verify(appointmentService, times(1)).findAll();
    }

    @Test
    public void testGetAppointmentsByPetId() {
        Long petId = 1L;
        List<Appointment> appointments = Arrays.asList(new Appointment(), new Appointment());
        when(appointmentService.findByPetId(petId)).thenReturn(appointments);

        ResponseEntity<List<Appointment>> response = appointmentController.getAppointmentsByPetId(petId);

        assertEquals(200, response.getStatusCodeValue());
        assertEquals(appointments, response.getBody());
        verify(appointmentService, times(1)).findByPetId(petId);
    }

    @Test
    public void testGetAppointmentsByPetId_NotFound() {
        Long petId = 1L;
        when(appointmentService.findByPetId(petId)).thenReturn(Arrays.asList());

        ResponseEntity<List<Appointment>> response = appointmentController.getAppointmentsByPetId(petId);

        assertEquals(404, response.getStatusCodeValue());
        verify(appointmentService, times(1)).findByPetId(petId);
    }
}