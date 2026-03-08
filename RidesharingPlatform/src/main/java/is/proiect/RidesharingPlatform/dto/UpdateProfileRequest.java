package is.proiect.RidesharingPlatform.dto;

import jakarta.validation.constraints.NotBlank;

public record UpdateProfileRequest(
        @NotBlank(message = "Numele nu poate fi gol")
        String name
) {}