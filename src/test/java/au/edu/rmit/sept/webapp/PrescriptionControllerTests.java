package au.edu.rmit.sept.webapp;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import au.edu.rmit.sept.webapp.controllers.PrescriptionController;
import au.edu.rmit.sept.webapp.models.Prescription;
import au.edu.rmit.sept.webapp.services.PrescriptionService;


public class PrescriptionControllerTests {

	private MockMvc mockMvc;

	@Mock
	private PrescriptionService prescriptionService;

	@InjectMocks
	private PrescriptionController prescriptionController;

	@BeforeEach
	public void setUp() {
		MockitoAnnotations.openMocks(this);
		mockMvc = MockMvcBuilders.standaloneSetup(prescriptionController).build();
	}

	@Test
	public void testCreatePrescription() throws Exception {
		Prescription prescription = new Prescription();
		Prescription savedPrescription = new Prescription();
		savedPrescription.setId(1L);

		when(prescriptionService.savePrescription(any(Prescription.class))).thenReturn(savedPrescription);

		ResponseEntity<Prescription> response = prescriptionController.createPrescription(prescription);

		assertEquals(HttpStatus.CREATED, response.getStatusCode());
		assertEquals(savedPrescription, response.getBody());
	}

	@Test
	public void testGetPrescriptionByPetId() throws Exception {
		Long petId = 1L;
		List<Prescription> prescriptions = Arrays.asList(new Prescription(), new Prescription());

		when(prescriptionService.findByPetId(petId)).thenReturn(prescriptions);

		ResponseEntity<List<Prescription>> response = prescriptionController.getPrescriptionByPetId(petId);

		assertEquals(HttpStatus.OK, response.getStatusCode());
		assertEquals(prescriptions, response.getBody());
	}

	@Test
	public void testCreatePrescriptionEndpoint() throws Exception {
		Prescription prescription = new Prescription();
		Prescription savedPrescription = new Prescription();
		savedPrescription.setId(1L);

		when(prescriptionService.savePrescription(any(Prescription.class))).thenReturn(savedPrescription);

		mockMvc.perform(post("/api/prescriptions")
				.contentType("application/json")
				.content("{\"id\":1}"))
				.andExpect(status().isCreated());
	}

	@Test
	public void testGetPrescriptionByPetIdEndpoint() throws Exception {
		Long petId = 1L;
		List<Prescription> prescriptions = Arrays.asList(new Prescription(), new Prescription());

		when(prescriptionService.findByPetId(petId)).thenReturn(prescriptions);

		mockMvc.perform(get("/api/prescriptions/pet/{petId}", petId))
				.andExpect(status().isOk());
	}
}