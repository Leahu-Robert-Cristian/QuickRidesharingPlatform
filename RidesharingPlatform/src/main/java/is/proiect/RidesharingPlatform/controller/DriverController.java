package is.proiect.RidesharingPlatform.controller;

import is.proiect.RidesharingPlatform.model.Ride;
import is.proiect.RidesharingPlatform.model.User;
import is.proiect.RidesharingPlatform.service.RideService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/driver")
@RequiredArgsConstructor
public class DriverController {

    private final RideService rideService;

    @PostMapping("/toggle-status")
    public ResponseEntity<Boolean> toggleStatus(Authentication authentication) {
        User driver = (User) authentication.getPrincipal();
        User updatedDriver = rideService.toggleDriverOnlineStatus(driver);
        return ResponseEntity.ok(updatedDriver.isOnline());
    }

    @GetMapping("/active-ride")
    public ResponseEntity<Ride> getActiveRide(Authentication authentication) {
        User driver = (User) authentication.getPrincipal();
        Ride activeRide = rideService.getActiveRideForDriver(driver);

        if (activeRide != null) {
            return ResponseEntity.ok(activeRide);
        } else {
            return ResponseEntity.noContent().build();
        }
    }
}