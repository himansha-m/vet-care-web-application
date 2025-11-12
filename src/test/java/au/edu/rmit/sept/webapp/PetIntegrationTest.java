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
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;


import com.fasterxml.jackson.databind.ObjectMapper;

import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.models.Pet;
import au.edu.rmit.sept.webapp.repositories.AccountRepository;
import au.edu.rmit.sept.webapp.repositories.AppointmentRepository;
import au.edu.rmit.sept.webapp.repositories.PrescriptionRepository;

import au.edu.rmit.sept.webapp.repositories.PetRepository;

@SpringBootTest
@AutoConfigureMockMvc
public class PetIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PetRepository petRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private ObjectMapper objectMapper;
    @Autowired
    private PrescriptionRepository prescriptionRepository;
    private Account account;
    private Pet pet;

    @BeforeEach
    public void setUp() {
        // Clear existing data to avoid conflicts
        prescriptionRepository.deleteAll(); // Ensure you delete prescriptions first
        appointmentRepository.deleteAll();
        petRepository.deleteAll();
        accountRepository.deleteAll();

        // Set up and save Account and Pet entities
        account = new Account(null, "John Doe", "johndoe", "johndoe@example.com", "password123");
        account = accountRepository.save(account);

        pet = new Pet("Buddy", 3, 25, "Golden Retriever", new Date(), "imageUrl");
        pet.setAccount(account);
        pet = petRepository.save(pet);
    }

    @Test
    public void testCreatePet() throws Exception {
        // Create a new pet associated with the account
        Pet newPet = new Pet("Charlie", 1, 20, "Poodle", new Date(), "imageUrl2");
        newPet.setAccount(account);
        String newPetJson = objectMapper.writeValueAsString(newPet);

        // POST request to create a new pet
        mockMvc.perform(post("/api/pets")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(newPetJson))
                .andExpect(status().isCreated());

        // Verify that the pet was saved
        assertThat(petRepository.findAll().size()).isGreaterThan(1);
    }

    @Test
    public void testUpdatePet() throws Exception {
        // Modify the pet details
        pet.setName("Buddy Updated");
        String updatedPetJson = objectMapper.writeValueAsString(pet);

        // PUT request to update the pet
        mockMvc.perform(put("/api/pets/" + pet.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updatedPetJson))
                .andExpect(status().isOk());

        // Verify the update
        Pet updatedPet = petRepository.findById(pet.getId()).orElse(null);
        assertThat(updatedPet).isNotNull();
        assertThat(updatedPet.getName()).isEqualTo("Buddy Updated");
    }

    @Test
    public void testDeletePet() throws Exception {
        // Perform the DELETE request to remove the pet
        mockMvc.perform(delete("/api/pets/" + pet.getId()))
                .andExpect(status().isNoContent());

        // Verify the deletion
        assertThat(petRepository.findById(pet.getId())).isEmpty();
    }
}