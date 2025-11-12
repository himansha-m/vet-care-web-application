package au.edu.rmit.sept.webapp.controllers;

import au.edu.rmit.sept.webapp.models.Appointment;
import au.edu.rmit.sept.webapp.models.Prescription;
import au.edu.rmit.sept.webapp.services.PrescriptionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/prescriptions")
public class PrescriptionController {

    private final PrescriptionService prescriptionService;

    @Autowired
    public PrescriptionController(PrescriptionService prescriptionService) {
        this.prescriptionService = prescriptionService;
    }

    @PostMapping
    public ResponseEntity<Prescription> createPrescription(@RequestBody Prescription prescription) {
        Prescription newprescription = prescriptionService.savePrescription(prescription);
    return new ResponseEntity<>(newprescription, HttpStatus.CREATED);
    }

    @GetMapping("/pet/{petId}")
    public ResponseEntity<List<Prescription>> getPrescriptionByPetId(@PathVariable Long petId) {
        List<Prescription> appointments = prescriptionService.findByPetId(petId);
        return ResponseEntity.ok(appointments);
    }



}
