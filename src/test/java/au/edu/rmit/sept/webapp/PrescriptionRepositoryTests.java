package au.edu.rmit.sept.webapp;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import au.edu.rmit.sept.webapp.models.Pet;
import au.edu.rmit.sept.webapp.models.Prescription;
import au.edu.rmit.sept.webapp.repositories.PetRepository;
import au.edu.rmit.sept.webapp.repositories.PrescriptionRepository;

@ExtendWith(SpringExtension.class)
@DataJpaTest
public class PrescriptionRepositoryTests {

    @Autowired
    private PrescriptionRepository prescriptionRepository;

    @Autowired
    private PetRepository petRepository;

    private Pet pet;

    @BeforeEach
    public void setUp() {
        pet = new Pet();
        pet.setName("Test Pet");
        pet.setBreed("Golden Retriever");
        pet.setWeight(25);
        pet.setAge(3);
        pet.setDateOfBirth(new java.util.Date());
        
        // Save pet to the database first to ensure it has an ID
        pet = petRepository.save(pet);

        Prescription prescription1 = new Prescription();
        prescription1.setPet(pet);

        Prescription prescription2 = new Prescription();
        prescription2.setPet(pet);

        // Save prescriptions to the database
        prescriptionRepository.save(prescription1);
        prescriptionRepository.save(prescription2);
    }

    @Test
    public void testFindByPetId() {
        List<Prescription> prescriptions = prescriptionRepository.findByPetId(pet.getId());
        assertThat(prescriptions).hasSize(2);
        assertThat(prescriptions.get(0).getPet().getId()).isEqualTo(pet.getId());
        assertThat(prescriptions.get(1).getPet().getId()).isEqualTo(pet.getId());
    }
}