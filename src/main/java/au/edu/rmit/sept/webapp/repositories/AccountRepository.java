package au.edu.rmit.sept.webapp.repositories;

import au.edu.rmit.sept.webapp.models.Account;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;


import java.util.Optional;

public interface AccountRepository extends JpaRepository<Account, Long> {
    Optional<Account> findByUsername(String username);
    Optional<Account> findByEmail(String email);

    @Transactional
    @Modifying
    @Query("update Account u set u.password = ?2 where u.email = ?1")
    void updatePassword(String email, String password);


}