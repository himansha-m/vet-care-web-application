package au.edu.rmit.sept.webapp;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import au.edu.rmit.sept.webapp.models.Account;

class AccountTests {

    private Account account;

    @BeforeEach
    void setUp() {
        account = new Account(1L, "John Doe", "johndoe", "johndoe@example.com", "password123");
    }

    @Test
    public void testDefaultConstructor() {
        Account account = new Account();
        assertNull(account.getId());
        assertNull(account.getName());
        assertNull(account.getUsername());
        assertNull(account.getPassword());
        assertNull(account.getEmail());
    }

    @Test
    void testAccountConstructor() {
        assertEquals(1L, account.getId());
        assertEquals("John Doe", account.getName());
        assertEquals("johndoe", account.getUsername());
        assertEquals("johndoe@example.com", account.getEmail());
        assertEquals("password123", account.getPassword());
    }

    @Test
    void testAccountSettersAndGetters() {
        account.setId(2L);
        account.setName("Jane Doe");
        account.setUsername("janedoe");
        account.setEmail("janedoe@example.com");
        account.setPassword("password456");

        assertEquals(2L, account.getId());
        assertEquals("Jane Doe", account.getName());
        assertEquals("janedoe", account.getUsername());
        assertEquals("password456", account.getPassword());
    }

    @Test
    void testAccountToString() {
        String expected = "Account{id=1, name='John Doe', username='johndoe', password='password123', email='johndoe@example.com'}";
        assertEquals(expected, account.toString());
    }
}