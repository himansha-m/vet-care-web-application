package au.edu.rmit.sept.webapp.models;

import jakarta.persistence.*;

@Entity
public class Appointment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long appointmentId;

    @ManyToOne
    @JoinColumn(name = "pet_id", nullable = false)
    private Pet pet;
    private String appointmentType;
    private String vetPreference;
    private String date;
    private String time;
    private String email;
    private String phone;
    private String firstName;
    private String lastName;
    private String reason;

    // Default constructor
    public Appointment() {}

    public Appointment(Long appointmentId, Pet pet,
                       String appointmentType, String vetPreference, String date,
                       String time, String email, String phone, String firstName,
                       String lastName, String petName, String reason) {
        this.appointmentId = appointmentId;
        this.pet = pet;

        this.appointmentType = appointmentType;
        this.vetPreference = vetPreference;
        this.date = date;
        this.time = time;
        this.email = email;
        this.phone = phone;
        this.firstName = firstName;
        this.lastName = lastName;
        this.reason = reason;
    }

    // Getters and Setters
    public Long getAppointmentId() {
        return appointmentId;
    }

    public void setAppointmentId(Long appointmentId) {
        this.appointmentId = appointmentId;
    }

    public Pet getPet() {
        return pet;
    }

    public void setPet(Pet pet) {
        this.pet = pet;
    }

    public String getAppointmentType() {
        return appointmentType;
    }

    public void setAppointmentType(String appointmentType) {
        this.appointmentType = appointmentType;
    }

    public String getVetPreference() {
        return vetPreference;
    }

    public void setVetPreference(String vetPreference) {
        this.vetPreference = vetPreference;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getTime() {
        return time;
    }

    public void setTime(String time) {
        this.time = time;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    @Override
    public String toString() {
        return "Appointment{" +
                "appointmentId=" + appointmentId +
                ", pet=" + pet +
                ", appointmentType='" + appointmentType + '\'' +
                ", vetPreference='" + vetPreference + '\'' +
                ", date='" + date + '\'' +
                ", time='" + time + '\'' +
                ", email='" + email + '\'' +
                ", phone='" + phone + '\'' +
                ", firstName='" + firstName + '\'' +
                ", lastName='" + lastName + '\'' +
                ", reason='" + reason + '\'' +
                '}';
    }

}