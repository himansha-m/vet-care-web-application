package au.edu.rmit.sept.webapp.controllers;

import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.models.Appointment;
import au.edu.rmit.sept.webapp.services.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:3000")


@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    @Autowired
    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @PostMapping
    public ResponseEntity<Appointment> createAppointment(@RequestBody Appointment appointment) {
        System.out.println("Received appointment data: " + appointment);
        Appointment savedAppointment = appointmentService.save(appointment);
        return ResponseEntity.ok(savedAppointment);
    }

    @GetMapping("/all/{}")
    public List<Appointment> getAllAppointments() {
        return appointmentService.findAll();
    }

    @DeleteMapping ("/{id}")
    public void deleteAppointment(@PathVariable Long id) {
        appointmentService.deleteById(id);

    }

    @GetMapping("/account/{accountId}")
    public ResponseEntity<List<Appointment>> findByAccountId(@PathVariable Long accountId) {
        List<Appointment> appointments = appointmentService.findByAccountId(accountId);
        return ResponseEntity.ok(appointments);
    }


    @GetMapping("/pet/{petId}")
    public ResponseEntity<List<Appointment>> getAppointmentsByPetId(@PathVariable Long petId) {
        List<Appointment> appointments = appointmentService.findByPetId(petId);
        System.out.println("Fetching appointments for pet ID: " + petId);
        System.out.println("Appointments found: " + appointments);

        if (appointments.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(appointments);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Appointment> updateAppointment(@PathVariable Long id, @RequestBody Appointment appointment) {
        // Check if the account exists
        Optional<Appointment> existingAppointmentOpt = appointmentService.findAppointmentById(id);
        if (existingAppointmentOpt.isEmpty()) {
            return ResponseEntity.notFound().build(); // Return 404 if account is not found
        }

        Appointment existingAppointment = existingAppointmentOpt.get();

        // Update fields from the request body
        existingAppointment.setDate(appointment.getDate());
        existingAppointment.setTime(appointment.getTime());



        appointmentService.save(existingAppointment);

        return ResponseEntity.ok(existingAppointment); // Return the updated account
    }

    
}