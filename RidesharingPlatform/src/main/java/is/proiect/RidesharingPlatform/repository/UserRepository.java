package is.proiect.RidesharingPlatform.repository;
import is.proiect.RidesharingPlatform.model.Ride;
import is.proiect.RidesharingPlatform.model.RideStatus;
import is.proiect.RidesharingPlatform.model.Role;
import is.proiect.RidesharingPlatform.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);
}
