package is.proiect.RidesharingPlatform.service;

import is.proiect.RidesharingPlatform.dto.RideRequestDto;
import is.proiect.RidesharingPlatform.model.Ride;
import is.proiect.RidesharingPlatform.model.RideStatus;
import is.proiect.RidesharingPlatform.model.Role;
import is.proiect.RidesharingPlatform.model.User;
import is.proiect.RidesharingPlatform.repository.RideRepository;
import is.proiect.RidesharingPlatform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class RideService {

    private final RideRepository rideRepository;
    private final UserRepository userRepository;
    private static final Double TARIF_BAZA = 5.0;
    private static final Double TARIF_PER_KM = 2.5;

    @Transactional
    public Ride requestRide(RideRequestDto requestDto, User passenger) {
        if (passenger.getRole() != Role.PASSENGER) {
            throw new IllegalStateException("Doar pasagerii pot solicita o cursă!");
        }

        Ride newRide = new Ride();
        newRide.setPassenger(passenger);
        newRide.setStartLocation(requestDto.startLocation());
        newRide.setEndLocation(requestDto.endLocation());
        newRide.setStatus(RideStatus.REQUESTED);

        // calcul pret
        Double distance = requestDto.distance();
        Double calculatedPrice = calculatePrice(distance);
        newRide.setPrice(calculatedPrice);
        newRide.setDistance(distance);

        return rideRepository.save(newRide);
    }

    public User toggleDriverOnlineStatus(User driver) {
        driver.setOnline(!driver.isOnline());
        return userRepository.save(driver);
    }

    @Transactional
    public Ride getActiveRideForDriver(User driver) {

        Optional<Ride> existingRide = rideRepository.findByDriverAndStatusIn(
                driver,
                List.of(RideStatus.ACCEPTED, RideStatus.IN_PROGRESS)
        );

        if (existingRide.isPresent()) {
            return existingRide.get();
        }

        if (driver.isOnline()) {
            Optional<Ride> pendingRide = rideRepository.findFirstByStatus(RideStatus.REQUESTED);

            if (pendingRide.isPresent()) {
                Ride ride = pendingRide.get();
                ride.setDriver(driver);
                ride.setStatus(RideStatus.ACCEPTED);
                return rideRepository.save(ride);
            }
        }

        return null;
    }

    public Double calculatePrice(Double distanceKm) {
        if (distanceKm == null || distanceKm < 0) return 10.0;

        double price = TARIF_BAZA + (distanceKm * TARIF_PER_KM);

        return Math.round(price * 100.0) / 100.0;
    }

    public List<Ride> getAvailableRides() {
        return rideRepository.findByStatus(RideStatus.REQUESTED);
    }

    @Transactional
    public Ride acceptRide(Long rideId, User driver) {
        if (driver.getRole() != Role.DRIVER) {
            throw new IllegalStateException("Doar șoferii pot accepta curse!");
        }
        Ride ride = rideRepository.findById(rideId)
                .orElseThrow(() -> new IllegalStateException("Cursa nu a fost găsită!"));
        if (ride.getStatus() != RideStatus.REQUESTED) {
            throw new IllegalStateException("Cursa nu mai este disponibilă!");
        }
        ride.setDriver(driver);
        ride.setStatus(RideStatus.ACCEPTED);
        return rideRepository.save(ride);
    }

    @Transactional
    public Ride startRide(Long rideId, User driver) {
        Ride ride = rideRepository.findById(rideId)
                .orElseThrow(() -> new IllegalStateException("Cursa nu a fost găsită!"));
        if (!ride.getDriver().getId().equals(driver.getId())) {
            throw new IllegalStateException("Nu poți porni o cursă care nu îți aparține!");
        }
        if (ride.getStatus() != RideStatus.ACCEPTED) {
            throw new IllegalStateException("Cursa nu poate fi pornită decât dacă este 'ACCEPTED'!");
        }
        ride.setStatus(RideStatus.IN_PROGRESS);
        return rideRepository.save(ride);
    }

    @Transactional
    public Ride completeRide(Long rideId, User driver) {
        Ride ride = rideRepository.findById(rideId)
                .orElseThrow(() -> new IllegalStateException("Cursa nu a fost găsită!"));
        if (!ride.getDriver().getId().equals(driver.getId())) {
            throw new IllegalStateException("Nu poți finaliza o cursă care nu îți aparține!");
        }
        if (ride.getStatus() != RideStatus.IN_PROGRESS) {
            throw new IllegalStateException("Cursa nu poate fi finalizată decât dacă este 'IN_PROGRESS'!");
        }
        ride.setStatus(RideStatus.COMPLETED);
        return rideRepository.save(ride);
    }

    public List<Ride> getUserHistory(User user) {
        return rideRepository.findAllByPassengerIdOrDriverId(user.getId(), user.getId());
    }
}