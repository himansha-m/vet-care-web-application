package au.edu.rmit.sept.webapp.models;

import jakarta.persistence.*;
import java.util.Date;

@Entity
public class Pet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private int age;

    @Column(nullable = false)
    private int weight;

    @Column(nullable = false)
    private String breed;

    @Column(nullable = false)
    private Date dateOfBirth;



    @Column
    private String imageUrl;

    @ManyToOne
    @JoinColumn(name = "account_id")
    private Account account;

    // Default constructor
    public Pet() {}

    // Constructor with fields
    public Pet(String name, int age, int weight, String breed, Date dateOfBirth, String imageUrl) {
        this.name = name;
        this.age = age;
        this.weight = weight;
        this.breed = breed;
        this.dateOfBirth = dateOfBirth;
        this.imageUrl = imageUrl;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }

    public int getWeight() { return weight; }
    public void setWeight(int weight) { this.weight = weight; }

    public String getBreed() { return breed; }
    public void setBreed(String breed) { this.breed = breed; }

    public Date getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(Date dateOfBirth) { this.dateOfBirth = dateOfBirth; }

    public Account getAccount() { return account; }
    public void setAccount(Account account) { this.account = account; }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }


    @Override
    public String toString() {
        return "Pet{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", age=" + age +
                ", weight=" + weight +
                ", breed='" + breed + '\'' +
                ", dateOfBirth=" + dateOfBirth +
                ", imageUrl='" + imageUrl + '\'' +
                ", account=" + account +
                '}';
    }
}
