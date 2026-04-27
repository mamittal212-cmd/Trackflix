package backend.controller;

import backend.model.AuthRequest;
import backend.model.AppUser;
import backend.repository.UserRepository;   // ✅ add this
import backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
private backend.repository.WatchlistRepository watchlistRepository;

@Autowired
private backend.repository.ReviewRepository reviewRepository;

@Autowired
private backend.repository.DiscussionRepository discussionRepository;
    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;  // ✅ add this

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody AuthRequest request) {
        String result = userService.register(request);
        return switch (result) {
            case "EMAIL_EXISTS" -> ResponseEntity.badRequest().body(Map.of("error", "Email already exists"));
            case "USERNAME_EXISTS" -> ResponseEntity.badRequest().body(Map.of("error", "Username already taken"));
            default -> ResponseEntity.ok(Map.of("message", "Registered successfully!"));
        };
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        Optional<AppUser> user = userService.login(request);
        if (user.isPresent()) {
            AppUser u = user.get();
            return ResponseEntity.ok(Map.of(
                "id", u.getId(),
                "username", u.getUsername(),
                "email", u.getEmail()
            ));
        }
        return ResponseEntity.badRequest().body(Map.of("error", "Invalid email or password"));
    }

    @GetMapping("/profile/{userId}")
    public ResponseEntity<?> getProfile(@PathVariable int userId) {  // ✅ typo fixed
        return userRepository.findById(userId)
            .map(u -> ResponseEntity.ok(Map.of(
                "id", u.getId(),
                "username", u.getUsername(),
                "email", u.getEmail(),
                "bio", u.getBio() != null ? u.getBio() : "",
                "profilePic", u.getProfilePic() != null ? u.getProfilePic() : ""
            )))
            .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/profile/{userId}")
    public ResponseEntity<?> updateProfile(@PathVariable int userId, @RequestBody Map<String, String> body) {
        return userRepository.findById(userId).map(u -> {
            if (body.containsKey("bio")) u.setBio(body.get("bio"));
            if (body.containsKey("profilePic")) u.setProfilePic(body.get("profilePic"));
            userRepository.save(u);
            return ResponseEntity.ok(Map.of("message", "Profile updated!"));
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/profile/{userId}/stats")
public ResponseEntity<?> getUserStats(@PathVariable int userId, @RequestParam String username) {
    long watchlistCount = watchlistRepository.findByUserId(userId).size();
    long reviewCount = reviewRepository.findByReviewerName(username).size();
    long discussionCount = discussionRepository.findByUserId(userId).size();
    return ResponseEntity.ok(Map.of(
        "watchlistCount", watchlistCount,
        "reviewCount", reviewCount,
        "discussionCount", discussionCount
    ));
}
}