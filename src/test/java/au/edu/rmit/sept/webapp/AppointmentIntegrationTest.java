package au.edu.rmit.sept.webapp;

import static org.assertj.core.api.Assertions.assertThat;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;

import au.edu.rmit.sept.webapp.models.Appointment;
import au.edu.rmit.sept.webapp.models.Pet;
import au.edu.rmit.sept.webapp.repositories.AppointmentRepository;
import au.edu.rmit.sept.webapp.repositories.PetRepository;

@SpringBootTest
@AutoConfigureMockMvc
public class AppointmentIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private PetRepository petRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private Pet testPet;

    @BeforeEach
    public void setUp() {
        // Clear existing data to avoid conflicts
        appointmentRepository.deleteAll();
        petRepository.deleteAll();

        // Set up a Pet entity similar to AppointmentRepositoryTests
        testPet = new Pet("Buddy", 3, 25, "Golden Retriever", new java.util.Date(), "imageUrl");
        testPet = petRepository.save(testPet);
    }

    @Test
    public void testCreateAppointment() throws Exception {
        // Create a new appointment object with the associated pet
        Appointment appointment = new Appointment();
        appointment.setPet(testPet);
        appointment.setAppointmentType("Checkup");
        appointment.setVetPreference("Dr. Smith");
        appointment.setDate("2024-10-15");
        appointment.setTime("10:00");
        appointment.setEmail("owner@example.com");
        appointment.setPhone("123456789");
        appointment.setFirstName("John");
        appointment.setLastName("Doe");
        appointment.setReason("Routine checkup");

        // Convert appointment to JSON
        String appointmentJson = objectMapper.writeValueAsString(appointment);

        // Perform the POST request to create a new appointment
        mockMvc.perform(post("/api/appointments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(appointmentJson))
                .andExpect(status().isOk());

        // Verify that the appointment was saved
        assertThat(appointmentRepository.findAll().size()).isGreaterThan(0);
    }
}
