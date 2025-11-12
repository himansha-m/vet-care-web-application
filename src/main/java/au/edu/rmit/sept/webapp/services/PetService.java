package au.edu.rmit.sept.webapp.services;

import au.edu.rmit.sept.webapp.models.Pet;
import au.edu.rmit.sept.webapp.repositories.PetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PetService {

    private final PetRepository petRepository;

    @Autowired
    public PetService(PetRepository petRepository) {
        this.petRepository = petRepository;
    }

    public List<Pet> findAllPets() {
        return petRepository.findAll();
    }

    public Optional<Pet> findPetById(Long id) {
        return petRepository.findById(id);
    }

    public Pet savePet(Pet pet) {
        return petRepository.save(pet);
    }

    public void deletePet(Long id) {
        petRepository.deleteById(id);
    }

    public List<Pet> findPetsByAccountId(Long accountId) {
        return petRepository.findByAccountId(accountId);
    }

    public Optional<Pet> findPetByIdAndAccountId(Long id, Long accountId) {
        return petRepository.findByIdAndAccountId(id, accountId);
    }

    public List<Pet> findAllPetsByAccountId(Long id) {
        return petRepository.findByAccountId(id);
    }
}