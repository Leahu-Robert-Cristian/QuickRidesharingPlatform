package is.proiect.RidesharingPlatform.dto;

import is.proiect.RidesharingPlatform.model.Role;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record RegisterRequest(
        @NotBlank(message =  "Name can't be empty")
        String name,

        @NotBlank(message =  "Email can't be empty")
        String email,

        @NotBlank(message =  "Password can't be empty")
        String password,

        @NotNull(message =  "Role must be specified")
        Role role

) {}
