package au.edu.rmit.sept.webapp;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.models.Pet;
import au.edu.rmit.sept.webapp.repositories.AccountRepository;
import au.edu.rmit.sept.webapp.repositories.PetRepository;

@ExtendWith(SpringExtension.class)
@DataJpaTest
public class PetRepositoryTests {

    @Autowired
    private PetRepository petRepository;

    @Autowired
    private AccountRepository accountRepository;

    private Account account1;
    private Account account2;
    private Pet pet1;
    private Pet pet2;

    @BeforeEach
    public void setUp() {
        // Create and save Account entities
        account1 = new Account(null, "John Doe", "johndoe", "johndoe@example.com", "password123");
        account2 = new Account(null, "Jane Doe", "janedoe", "janedoe@example.com", "password456");
        account1 = accountRepository.save(account1);
        account2 = accountRepository.save(account2);

        // Create and save Pet entities linked to accounts
        pet1 = new Pet("Buddy", 3, 25, "Golden Retriever", new java.util.Date(), "imageUrl");
        pet1.setAccount(account1);
        pet1 = petRepository.save(pet1);

        pet2 = new Pet("Max", 2, 30, "Labrador", new java.util.Date(), "imageUrl");
        pet2.setAccount(account2);
        pet2 = petRepository.save(pet2);
    }

    @Test
    public void testFindByAccountId() {
        // Find pets by account1 ID
        List<Pet> pets = petRepository.findByAccountId(account1.getId());
        assertThat(pets).hasSize(1);
        assertThat(pets.get(0).getAccount().getId()).isEqualTo(account1.getId());
        assertThat(pets.get(0).getName()).isEqualTo("Buddy");

        // Find pets by account2 ID
        pets = petRepository.findByAccountId(account2.getId());
        assertThat(pets).hasSize(1);
        assertThat(pets.get(0).getAccount().getId()).isEqualTo(account2.getId());
        assertThat(pets.get(0).getName()).isEqualTo("Max");
    }

    @Test
    public void testFindByIdAndAccountId() {
        // Find pet by its ID and account1 ID
        Optional<Pet> foundPet = petRepository.findByIdAndAccountId(pet1.getId(), account1.getId());
        assertThat(foundPet).isPresent();
        assertThat(foundPet.get().getId()).isEqualTo(pet1.getId());
        assertThat(foundPet.get().getAccount().getId()).isEqualTo(account1.getId());

        // Ensure pet with mismatched account and pet ID is not found
        foundPet = petRepository.findByIdAndAccountId(pet2.getId(), account1.getId());
        assertThat(foundPet).isNotPresent();
    }
}
