package au.edu.rmit.sept.webapp;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import au.edu.rmit.sept.webapp.models.Pet;
import au.edu.rmit.sept.webapp.models.Prescription;

public class PrescriptionTests {

    private Prescription prescription;
    private Pet pet;

    @BeforeEach
    public void setUp() {
        pet = new Pet(); // Assuming Pet has a default constructor
        prescription = new Prescription(pet, "13/10/2024", "MedicineName", "2 weeks", 3, 50, "AUTH123");
    }

    @Test
    public void testGetId() {
        prescription.setId(1L);
        assertEquals(1L, prescription.getId());
    }

    @Test
    public void testSetId() {
        prescription.setId(2L);
        assertEquals(2L, prescription.getId());
    }

    @Test
    public void testGetPet() {
        assertEquals(pet, prescription.getPet());
    }

    @Test
    public void testSetPet() {
        Pet newPet = new Pet(); // Assuming Pet has a default constructor
        prescription.setPet(newPet);
        assertEquals(newPet, prescription.getPet());
    }

    @Test
    public void testGetName() {
        assertEquals("MedicineName", prescription.getName());
    }

    @Test
    public void testSetName() {
        prescription.setName("NewMedicineName");
        assertEquals("NewMedicineName", prescription.getName());
    }

    @Test
    public void testGetLength() {
        assertEquals("2 weeks", prescription.getLength());
    }

    @Test
    public void testSetLength() {
        prescription.setLength("3 weeks");
        assertEquals("3 weeks", prescription.getLength());
    }

    @Test
    public void testGetDosageFrequency() {
        assertEquals(3, prescription.getDosageFrequency());
    }

    @Test
    public void testSetDosageFrequency() {
        prescription.setDosageFrequency(4);
        assertEquals(4, prescription.getDosageFrequency());
    }

    @Test
    public void testGetDosageAmount() {
        assertEquals(50, prescription.getDosageAmount());
    }

    @Test
    public void testSetDosageAmount() {
        prescription.setDosageAmount(60);
        assertEquals(60, prescription.getDosageAmount());
    }

    @Test
    public void testGetAuthoriseNumber() {
        assertEquals("AUTH123", prescription.getAuthoriseNumber());
    }

    @Test
    public void testSetAuthoriseNumber() {
        prescription.setAuthoriseNumber("AUTH456");
        assertEquals("AUTH456", prescription.getAuthoriseNumber());
    }
}