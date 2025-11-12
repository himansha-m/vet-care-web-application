package au.edu.rmit.sept.webapp.services;

import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.repositories.AccountRepository;
import lombok.Builder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class AccountService {

    private final AccountRepository accountRepository;
    private final PasswordEncoder passwordEncoder;  // Injected PasswordEncoder

    @Autowired
    public AccountService(AccountRepository accountRepository, PasswordEncoder passwordEncoder) {
        this.accountRepository = accountRepository;
        this.passwordEncoder = passwordEncoder;  // Properly initialized
    }

    public List<Account> findAllAccounts() {
        return accountRepository.findAll();
    }

    public Optional<Account> findAccountById(Long id) {
        return accountRepository.findById(id);
    }


    public Account getAccountByUsername(String username) {
        return accountRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Account not found with username: " + username));
    }
    public Account saveAccount(Account account) {
        // Encode the password before saving the account
        account.setPassword(passwordEncoder.encode(account.getPassword()));
        return accountRepository.save(account);
    }

    public void deleteAccount(Long id) {
        accountRepository.deleteById(id);
    }

    public void updateAccount(Account account) {
        accountRepository.save(account);
    }

    public boolean validateUser(String username, String password) {
        Optional<Account> account = accountRepository.findByUsername(username);
        // Check if the account exists and validate the password
        System.out.print("hello" );
        System.out.print( account.isPresent() && passwordEncoder.matches(password, account.get().getPassword()));
        return account.isPresent() && passwordEncoder.matches(password, account.get().getPassword());
    }
}