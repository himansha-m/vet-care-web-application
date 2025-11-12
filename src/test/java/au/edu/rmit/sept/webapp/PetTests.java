package au.edu.rmit.sept.webapp;

import java.util.Date;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.models.Pet;

class PetTests {

    private Pet pet;
    private Account account;

    @BeforeEach
    void setUp() {
        // Initialize Account object for association
        account = new Account(1L, "John Doe", "johndoe", "johndoe@example.com", "password123");

        // Initialize Pet object with default values
        pet = new Pet("Buddy", 3, 25, "Golden Retriever", new Date(), "imageUrl");
        pet.setAccount(account);
        pet.setId(1L);
    }

    @Test
    public void testDefaultConstructor() {
        Pet pet = new Pet();
        assertNull(pet.getId());
        assertNull(pet.getName());
        assertEquals(0, pet.getAge());
        assertEquals(0, pet.getWeight());
        assertNull(pet.getBreed());
        assertNull(pet.getDateOfBirth());
        assertNull(pet.getImageUrl());
        assertNull(pet.getAccount());
    }

    @Test
    void testPetConstructor() {
        assertEquals("Buddy", pet.getName());
        assertEquals(3, pet.getAge());
        assertEquals(25, pet.getWeight());
        assertEquals("Golden Retriever", pet.getBreed());
        assertEquals("imageUrl", pet.getImageUrl());
        assertEquals(account, pet.getAccount());
    }

    @Test
    void testPetSettersAndGetters() {
        pet.setName("Max");
        pet.setAge(5);
        pet.setWeight(30);
        pet.setBreed("Labrador");
        pet.setImageUrl("newImageUrl");

        assertEquals("Max", pet.getName());
        assertEquals(5, pet.getAge());
        assertEquals(30, pet.getWeight());
        assertEquals("Labrador", pet.getBreed());
        assertEquals("newImageUrl", pet.getImageUrl());
    }

    @Test
    void testPetToString() {
        String expected = "Pet{id=1, name='Buddy', age=3, weight=25, breed='Golden Retriever', dateOfBirth=" + pet.getDateOfBirth() + ", imageUrl='imageUrl', account=Account{id=1, name='John Doe', username='johndoe', password='password123', email='johndoe@example.com'}}";
        assertEquals(expected, pet.toString());
    }
}
