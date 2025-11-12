package au.edu.rmit.sept.webapp;

import static org.assertj.core.api.Assertions.assertThat;

import au.edu.rmit.sept.webapp.repositories.PrescriptionRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;

import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.repositories.AccountRepository;
import au.edu.rmit.sept.webapp.repositories.PetRepository;
import au.edu.rmit.sept.webapp.repositories.PrescriptionRepository;

@SpringBootTest
@AutoConfigureMockMvc
public class AccountIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private PetRepository petRepository;
    @Autowired
    private PrescriptionRepository prescriptionRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void testUserRegistration() throws Exception {
        // Clean up any existing test data
        prescriptionRepository.deleteAll();

        petRepository.deleteAll();
        accountRepository.deleteAll();

        // Create a new account object
        Account account = new Account();
        account.setName("John Doe");
        account.setUsername("johndoe");
        account.setPassword("password123"); 
        account.setEmail("johndoe@example.com");

        // Convert the account to JSON
        String accountJson = objectMapper.writeValueAsString(account);

        // Perform the POST request to create a new account
        mockMvc.perform(post("/api/accounts")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(accountJson))
                .andExpect(status().isOk());

        // Verify that the account was saved in the repository
        Account savedAccount = accountRepository.findByUsername("johndoe").orElse(null);
        assertThat(savedAccount).isNotNull();
        assertThat(savedAccount.getName()).isEqualTo("John Doe");
        assertThat(savedAccount.getEmail()).isEqualTo("johndoe@example.com");
        assertThat(savedAccount.getPassword()).isNotEqualTo("password123"); // Should be encoded
    }
}
