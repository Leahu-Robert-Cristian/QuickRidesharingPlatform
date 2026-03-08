package is.proiect.RidesharingPlatform.dto;

// Folosim 'record' pentru simplitate
public record LocationUpdateDto(
        double latitude,
        double longitude
) {}