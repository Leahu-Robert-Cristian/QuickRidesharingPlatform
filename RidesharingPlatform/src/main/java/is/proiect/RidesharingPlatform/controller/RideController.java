package is.proiect.RidesharingPlatform.controller;

import is.proiect.RidesharingPlatform.dto.RideRequestDto;
import is.proiect.RidesharingPlatform.model.Ride;
import is.proiect.RidesharingPlatform.model.User;
import is.proiect.RidesharingPlatform.service.RideService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication; // Import important
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rides")
@RequiredArgsConstructor
public class RideController {

    private final RideService rideService;

    @PostMapping("/request")
    public ResponseEntity<Ride> requestRide(
            @Valid @RequestBody RideRequestDto rideRequestDto,
            Authentication authentication
    ) {
        User passenger = (User) authentication.getPrincipal();

        Ride newRide = rideService.requestRide(rideRequestDto, passenger);

        return ResponseEntity.status(HttpStatus.CREATED).body(newRide);
    }

    @GetMapping("/available")
    public ResponseEntity<List<Ride>> getAvailableRides() {
        return ResponseEntity.ok(rideService.getAvailableRides());
    }

    @PostMapping("/{rideId}/accept")
    public ResponseEntity<Ride> acceptRide(
            @PathVariable Long rideId,
            Authentication authentication
    ) {
        User driver = (User) authentication.getPrincipal();
        Ride acceptedRide = rideService.acceptRide(rideId, driver);
        return ResponseEntity.ok(acceptedRide);
    }

    @PostMapping("/{rideId}/start")
    public ResponseEntity<Ride> startRide(
            @PathVariable Long rideId,
            Authentication authentication
    ) {
        User driver = (User) authentication.getPrincipal();
        Ride startedRide = rideService.startRide(rideId, driver);
        return ResponseEntity.ok(startedRide);
    }

    @GetMapping("/history")
    public ResponseEntity<List<Ride>> getRideHistory(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(rideService.getUserHistory(user));
    }

    @PostMapping("/{rideId}/complete")
    public ResponseEntity<Ride> completeRide(
            @PathVariable Long rideId,
            Authentication authentication
    ) {
        User driver = (User) authentication.getPrincipal();
        Ride completedRide = rideService.completeRide(rideId, driver);
        return ResponseEntity.ok(completedRide);
    }

    @GetMapping("/calculate")
    public ResponseEntity<Double> calculatePrice(@RequestParam Double distance) {
        return ResponseEntity.ok(rideService.calculatePrice(distance));
    }

}