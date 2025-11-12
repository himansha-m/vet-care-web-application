package au.edu.rmit.sept.webapp.services;
import java.util.List;
import java.util.Optional;

import au.edu.rmit.sept.webapp.models.Appointment;
import au.edu.rmit.sept.webapp.models.Pet;
import au.edu.rmit.sept.webapp.repositories.AppointmentRepository;
import au.edu.rmit.sept.webapp.repositories.PetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;


    @Autowired
    public AppointmentService(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }
    public void deleteById(long id) {
        appointmentRepository.deleteById(id);
    }

    public Appointment save(Appointment appointment) {
        return appointmentRepository.save(appointment);
    }
    public Optional<Appointment> findAppointmentById(long id) {
        return appointmentRepository.findById(id);
    }
    public List<Appointment> findAll() {
        return appointmentRepository.findAll();
    }

    public List<Appointment> findByAccountId(Long accountId) {
        return appointmentRepository.findByPet_Account_Id(accountId);
    }

    public List<Appointment> findByPetId(Long petId) {
        return appointmentRepository.findByPetId(petId);
    }


}