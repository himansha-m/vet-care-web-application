package au.edu.rmit.sept.webapp.utils;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RegisteredRequest {

    private String name;
    private String email;
    private String username;
    private String password;
}
