package au.edu.rmit.sept.webapp;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.repositories.AccountRepository;

@ExtendWith(SpringExtension.class)
@DataJpaTest
public class AccountRepositoryTests {

    @Autowired
    private AccountRepository accountRepository;

    private Account account;

    @BeforeEach
    public void setUp() {
        account = new Account();
        account.setUsername("testuser");
        account.setPassword("password");
        accountRepository.save(account);
    }

    @Test
    public void testFindByUsername() {
        Optional<Account> foundAccount = accountRepository.findByUsername("testuser");
        assertTrue(foundAccount.isPresent());
        assertEquals("testuser", foundAccount.get().getUsername());
    }

    @Test
    public void testFindByUsername_NotFound() {
        Optional<Account> foundAccount = accountRepository.findByUsername("nonexistentuser");
        assertFalse(foundAccount.isPresent());
    }
}