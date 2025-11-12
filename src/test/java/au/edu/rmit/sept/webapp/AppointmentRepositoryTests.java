package au.edu.rmit.sept.webapp;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import au.edu.rmit.sept.webapp.models.Appointment;
import au.edu.rmit.sept.webapp.models.Pet;
import au.edu.rmit.sept.webapp.repositories.AppointmentRepository;
import au.edu.rmit.sept.webapp.repositories.PetRepository;

@ExtendWith(SpringExtension.class)
@DataJpaTest
public class AppointmentRepositoryTests {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private PetRepository petRepository;

    private Appointment appointment1;
    private Appointment appointment2;
    private Pet pet1;
    private Pet pet2;

    @BeforeEach
    public void setUp() {
        // Create and save Pet entities
        pet1 = new Pet("Buddy", 3, 25, "Golden Retriever", new java.util.Date(), "imageUrl");
        pet2 = new Pet("Max", 2, 30, "Labrador", new java.util.Date(), "imageUrl");
        pet1 = petRepository.save(pet1);
        pet2 = petRepository.save(pet2);

        // Create and save Appointment 1 for pet1
        appointment1 = new Appointment();
        appointment1.setPet(pet1);
        appointment1.setDate("2023-10-01");
        appointmentRepository.save(appointment1);

        // Create and save Appointment 2 for pet2
        appointment2 = new Appointment();
        appointment2.setPet(pet2);
        appointment2.setDate("2023-10-02");
        appointmentRepository.save(appointment2);
    }

    @Test
    public void testFindByPetId() {
        // Find appointments by pet1 ID
        List<Appointment> appointments = appointmentRepository.findByPetId(pet1.getId());
        assertThat(appointments).hasSize(1);
        assertThat(appointments.get(0).getPet().getId()).isEqualTo(pet1.getId());

        // Find appointments by pet2 ID
        appointments = appointmentRepository.findByPetId(pet2.getId());
        assertThat(appointments).hasSize(1);
        assertThat(appointments.get(0).getPet().getId()).isEqualTo(pet2.getId());
    }
}
