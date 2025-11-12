package au.edu.rmit.sept.webapp;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import au.edu.rmit.sept.webapp.models.LoginRequest;

class LoginRequestTests {

    private LoginRequest loginRequest;

    @BeforeEach
    void setUp() {
        loginRequest = new LoginRequest();
        loginRequest.setUsername("testuser");
        loginRequest.setPassword("password123");
    }

    @Test
    public void testDefaultConstructor() {
        LoginRequest loginRequest = new LoginRequest();
        assertNull(loginRequest.getUsername());
        assertNull(loginRequest.getPassword());
    }

    @Test
    void testLoginRequestSettersAndGetters() {
        loginRequest.setUsername("newuser");
        loginRequest.setPassword("newpassword123");

        assertEquals("newuser", loginRequest.getUsername());
        assertEquals("newpassword123", loginRequest.getPassword());
    }

    @Test
    void testLoginRequestConstructorValues() {
        assertEquals("testuser", loginRequest.getUsername());
        assertEquals("password123", loginRequest.getPassword());
    }
}
