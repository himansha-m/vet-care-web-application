package au.edu.rmit.sept.webapp.models;

import lombok.Builder;

@Builder
public record MailBody( String to, String subject, String text) {


}
