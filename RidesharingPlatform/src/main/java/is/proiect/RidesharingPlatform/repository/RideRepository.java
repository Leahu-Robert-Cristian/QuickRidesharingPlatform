package is.proiect.RidesharingPlatform.repository;

import is.proiect.RidesharingPlatform.model.Ride;
import is.proiect.RidesharingPlatform.model.RideStatus;
import is.proiect.RidesharingPlatform.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RideRepository extends JpaRepository<Ride, Long> {
    List<Ride> findByStatus(RideStatus status);
    List<Ride> findAllByPassengerIdOrDriverId(Long passengerId, Long driverId);
    Optional<Ride> findByDriverAndStatusIn(User driver, List<RideStatus> statuses);
    Optional<Ride> findFirstByStatus(RideStatus status);
}
