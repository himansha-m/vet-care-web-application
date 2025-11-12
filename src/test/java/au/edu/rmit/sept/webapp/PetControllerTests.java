package au.edu.rmit.sept.webapp;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import au.edu.rmit.sept.webapp.controllers.PetController;
import au.edu.rmit.sept.webapp.models.Pet;
import au.edu.rmit.sept.webapp.services.PetService;

public class PetControllerTests {

    @Mock
    private PetService petService;

    @InjectMocks
    private PetController petController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testGetAllPets() {
        List<Pet> pets = Arrays.asList(new Pet(), new Pet());
        when(petService.findAllPets()).thenReturn(pets);

        ResponseEntity<List<Pet>> response = petController.getAllPets();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(pets, response.getBody());
    }

    @Test
    public void testGetPetById_Found() {
        Pet pet = new Pet();
        when(petService.findPetById(anyLong())).thenReturn(Optional.of(pet));

        ResponseEntity<Pet> response = petController.getPetById(1L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(pet, response.getBody());
    }

    @Test
    public void testGetPetById_NotFound() {
        when(petService.findPetById(anyLong())).thenReturn(Optional.empty());

        ResponseEntity<Pet> response = petController.getPetById(1L);

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
    }

    @Test
    public void testCreatePet() {
        Pet pet = new Pet();
        when(petService.savePet(any(Pet.class))).thenReturn(pet);

        ResponseEntity<Pet> response = petController.createPet(pet);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals(pet, response.getBody());
    }

    @Test
    public void testUpdatePet_Found() {
        Pet pet = new Pet();
        when(petService.findPetById(anyLong())).thenReturn(Optional.of(pet));
        when(petService.savePet(any(Pet.class))).thenReturn(pet);

        ResponseEntity<Pet> response = petController.updatePet(1L, pet);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(pet, response.getBody());
    }

    @Test
    public void testUpdatePet_NotFound() {
        when(petService.findPetById(anyLong())).thenReturn(Optional.empty());

        ResponseEntity<Pet> response = petController.updatePet(1L, new Pet());

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
    }

    @Test
    public void testDeletePet_Found() {
        Pet pet = new Pet();
        when(petService.findPetById(anyLong())).thenReturn(Optional.of(pet));
        doNothing().when(petService).deletePet(anyLong());

        ResponseEntity<Void> response = petController.deletePet(1L);

        assertEquals(HttpStatus.NO_CONTENT, response.getStatusCode());
        verify(petService, times(1)).deletePet(1L);
    }

    @Test
    public void testDeletePet_NotFound() {
        when(petService.findPetById(anyLong())).thenReturn(Optional.empty());

        ResponseEntity<Void> response = petController.deletePet(1L);

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
    }

    @Test
    public void testGetAllPetsByAccountId_Found() {
        List<Pet> pets = Arrays.asList(new Pet(), new Pet());
        when(petService.findAllPetsByAccountId(anyLong())).thenReturn(pets);

        ResponseEntity<List<Pet>> response = petController.getAllPetsByAccountId(1L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(pets, response.getBody());
    }

    @Test
    public void testGetAllPetsByAccountId_NotFound() {
        when(petService.findAllPetsByAccountId(anyLong())).thenReturn(Arrays.asList());

        ResponseEntity<List<Pet>> response = petController.getAllPetsByAccountId(1L);

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
    }
}