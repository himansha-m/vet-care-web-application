package au.edu.rmit.sept.webapp.controllers;

import au.edu.rmit.sept.webapp.models.Account;
import au.edu.rmit.sept.webapp.models.LoginRequest;
import au.edu.rmit.sept.webapp.services.AccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:3000")  // Allow CORS for this controller
@RequestMapping("/api/accounts") // Adjusted to use 'accounts' to match the model
public class AccountController {

    private final AccountService accountService;

    @Autowired
    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping
    public List<Account> getAllAccounts() {
        return accountService.findAllAccounts(); // Adjusted method name in service
    }

    @GetMapping("/{id}")
    public ResponseEntity<Account> getAccountById(@PathVariable Long id) {
        Optional<Account> account = accountService.findAccountById(id); // Adjusted method name in service
        return account.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Account> createAccount(@RequestBody Account account) {
        System.out.print(account);
        Account savedAccount = accountService.saveAccount(account);
        return ResponseEntity.ok(savedAccount);
    }
    @GetMapping("/username/{username}")
    public Account getAccountByUsername(@PathVariable String username) {
        return accountService.getAccountByUsername(username);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAccount(@PathVariable Long id) {
        accountService.deleteAccount(id); // Adjusted method name in service
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Account> updateAccount(@PathVariable Long id, @RequestBody Account account) {
        // Check if the account exists
        Optional<Account> existingAccountOpt = accountService.findAccountById(id);
        if (existingAccountOpt.isEmpty()) {
            return ResponseEntity.notFound().build(); // Return 404 if account is not found
        }

        Account existingAccount = existingAccountOpt.get();

        // Update fields from the request body
        existingAccount.setUsername(account.getUsername());
        existingAccount.setEmail(account.getEmail());
        existingAccount.setName(account.getName());



        accountService.updateAccount(existingAccount);

        return ResponseEntity.ok(existingAccount); // Return the updated account
    }
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody LoginRequest loginRequest) {
        boolean isValid = accountService.validateUser(loginRequest.getUsername(), loginRequest.getPassword());
        System.out.println(isValid);
        if (isValid) {
            return ResponseEntity.ok("Login successful");
        } else {
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }
}