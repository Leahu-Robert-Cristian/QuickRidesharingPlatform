package is.proiect.RidesharingPlatform.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record RideRequestDto(
    @NotBlank(message = "Locația de plecare nu poate fi goală")
    String startLocation,

    @NotBlank(message = "Destinația nu poate fi goală")
    String endLocation,

    @NotNull(message = "Distanța este necesară pentru calculul prețului")
    Double distance
) {}