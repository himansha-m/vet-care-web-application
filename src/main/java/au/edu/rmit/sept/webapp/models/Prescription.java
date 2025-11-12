package au.edu.rmit.sept.webapp.models;

import jakarta.persistence.*;

@Entity
public class Prescription {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @ManyToOne
    @JoinColumn(name = "pet_id", nullable = false)
    private Pet pet; // Change to Pet class reference

    private String name;
    private String length;
    private int dosageFrequency;
    private int dosageAmount;
    private String authoriseNumber; // Change to lowercase to follow naming conventions
    private String date;
    // Getters and Setters
    public Prescription() {
    }

    public Prescription(Pet pet, String date, String name, String length, int dosageFrequency, int dosageAmount, String authoriseNumber) {
        this.pet = pet;
        this.name = name;
        this.length = length;
        this.dosageFrequency = dosageFrequency;
        this.dosageAmount = dosageAmount;
        this.authoriseNumber = authoriseNumber;
        this.date = date;
    }

    public long getId() {
        return id;
    }
    public String setDate(String date) {
        return this.date = date;
    }
    public String getDate() {
        return date;
    }

    public void setId(long id) {
        this.id = id;
    }

    public Pet getPet() {
        return pet;
    }

    public void setPet(Pet pet) {
        this.pet = pet;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getLength() {
        return length;
    }

    public void setLength(String length) {
        this.length = length;
    }

    public int getDosageFrequency() {
        return dosageFrequency;
    }

    public void setDosageFrequency(int dosageFrequency) {
        this.dosageFrequency = dosageFrequency;
    }

    public int getDosageAmount() {
        return dosageAmount;
    }

    public void setDosageAmount(int dosageAmount) {
        this.dosageAmount = dosageAmount;
    }

    public String getAuthoriseNumber() {
        return authoriseNumber;
    }

    public void setAuthoriseNumber(String authoriseNumber) {
        this.authoriseNumber = authoriseNumber;
    }
}