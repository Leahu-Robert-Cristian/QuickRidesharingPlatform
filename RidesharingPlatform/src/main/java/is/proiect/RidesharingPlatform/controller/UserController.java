package is.proiect.RidesharingPlatform.controller;

import is.proiect.RidesharingPlatform.dto.UpdateProfileRequest;
import is.proiect.RidesharingPlatform.model.User;
import is.proiect.RidesharingPlatform.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PutMapping("/profile")
    public ResponseEntity<User> updateProfile(
            @RequestBody UpdateProfileRequest request,
            Authentication authentication
    ) {
        User currentUser = (User) authentication.getPrincipal();
        User updatedUser = userService.updateUserProfile(currentUser, request);
        return ResponseEntity.ok(updatedUser);
    }
}