package au.edu.rmit.sept.webapp;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import au.edu.rmit.sept.webapp.controllers.AccountController;
import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.models.LoginRequest;
import au.edu.rmit.sept.webapp.services.AccountService;

class AccountControllerTests {

    @Mock
    private AccountService accountService;

    @InjectMocks
    private AccountController accountController;

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(accountController).build();
    }

    @Test
    void testGetAllAccounts() throws Exception {
        List<Account> accounts = Arrays.asList(new Account(), new Account());
        when(accountService.findAllAccounts()).thenReturn(accounts);

        mockMvc.perform(get("/api/accounts"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(accounts.size()));

        verify(accountService, times(1)).findAllAccounts();
    }

    @Test
    void testGetAccountById() throws Exception {
        Account account = new Account();
        when(accountService.findAccountById(1L)).thenReturn(Optional.of(account));

        mockMvc.perform(get("/api/accounts/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(account.getId()));

        verify(accountService, times(1)).findAccountById(1L);
    }

    @Test
    void testGetAccountByIdNotFound() throws Exception {
        when(accountService.findAccountById(1L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/accounts/1"))
                .andExpect(status().isNotFound());

        verify(accountService, times(1)).findAccountById(1L);
    }

    @Test
    void testCreateAccount() throws Exception {
        Account account = new Account();
        when(accountService.saveAccount(any(Account.class))).thenReturn(account);

        mockMvc.perform(post("/api/accounts")
                .contentType("application/json")
                .content("{\"username\":\"testuser\",\"password\":\"testpass\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value(account.getUsername()));

        verify(accountService, times(1)).saveAccount(any(Account.class));
    }

    @Test
    void testGetAccountByUsername() throws Exception {
        Account account = new Account();
        when(accountService.getAccountByUsername("testuser")).thenReturn(account);

        mockMvc.perform(get("/api/accounts/username/testuser"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value(account.getUsername()));

        verify(accountService, times(1)).getAccountByUsername("testuser");
    }

    @Test
    void testDeleteAccount() throws Exception {
        doNothing().when(accountService).deleteAccount(1L);

        mockMvc.perform(delete("/api/accounts/1"))
                .andExpect(status().isNoContent());

        verify(accountService, times(1)).deleteAccount(1L);
    }

    @Test
    void testLogin() throws Exception {
        LoginRequest loginRequest = new LoginRequest();
        loginRequest.setUsername("testuser");
        loginRequest.setPassword("testpass");

        when(accountService.validateUser("testuser", "testpass")).thenReturn(true);

        mockMvc.perform(post("/api/accounts/login")
                .contentType("application/json")
                .content("{\"username\":\"testuser\",\"password\":\"testpass\"}"))
                .andExpect(status().isOk())
                .andExpect(content().string("Login successful"));

        verify(accountService, times(1)).validateUser("testuser", "testpass");
    }

    @Test
    void testLoginInvalidCredentials() throws Exception {
        when(accountService.validateUser("testuser", "testpass")).thenReturn(false);

        mockMvc.perform(post("/api/accounts/login")
                .contentType("application/json")
                .content("{\"username\":\"testuser\",\"password\":\"testpass\"}"))
                .andExpect(status().isUnauthorized())
                .andExpect(content().string("Invalid credentials"));

        verify(accountService, times(1)).validateUser("testuser", "testpass");
    }
}