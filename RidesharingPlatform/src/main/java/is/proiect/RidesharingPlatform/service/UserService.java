package is.proiect.RidesharingPlatform.service;

import is.proiect.RidesharingPlatform.dto.UpdateProfileRequest;
import is.proiect.RidesharingPlatform.model.User;
import is.proiect.RidesharingPlatform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public User updateUserProfile(User currentUser, UpdateProfileRequest request) {
        currentUser.setName(request.name());

        return userRepository.save(currentUser);
    }
}