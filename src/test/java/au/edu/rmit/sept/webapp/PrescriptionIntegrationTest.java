package au.edu.rmit.sept.webapp;

import java.util.Date;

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

import au.edu.rmit.sept.webapp.models.Pet;
import au.edu.rmit.sept.webapp.models.Prescription;
import au.edu.rmit.sept.webapp.repositories.AppointmentRepository;
import au.edu.rmit.sept.webapp.repositories.PetRepository;
import au.edu.rmit.sept.webapp.repositories.PrescriptionRepository;

@SpringBootTest
@AutoConfigureMockMvc
public class PrescriptionIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PrescriptionRepository prescriptionRepository;

    @Autowired
    private PetRepository petRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private Pet pet;

    @BeforeEach
    public void setUp() {
        // Clear existing data
        prescriptionRepository.deleteAll();
        appointmentRepository.deleteAll();
        petRepository.deleteAll();

        // Set up and save Pet entity
        pet = new Pet("Test Pet", 3, 25, "Golden Retriever", new Date(), "imageUrl");
        pet = petRepository.save(pet);
    }

    @Test
    public void testCreatePrescription() throws Exception {
        // Create a new Prescription for the pet
        Prescription newPrescription = new Prescription(pet,"date", "Painkillers", "2 weeks", 2, 1, "AUTH456");
        String prescriptionJson = objectMapper.writeValueAsString(newPrescription);

        // Perform POST request to create new Prescription
        mockMvc.perform(post("/api/prescriptions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(prescriptionJson))
                .andExpect(status().isCreated());

        // Verify that the prescription was saved
        assertThat(prescriptionRepository.findAll().size()).isGreaterThan(0);
    }
}