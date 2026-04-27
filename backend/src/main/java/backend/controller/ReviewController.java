package backend.controller;

import backend.model.Review;
import backend.service.ReviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "http://localhost:5173")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @GetMapping("/movie/{movieId}")
    public List<Review> getReviewsByMovie(@PathVariable int movieId) {
        return reviewService.getReviewsByMovieId(movieId);
    }

    @GetMapping("/movie/{movieId}/user/{username}")
    public Optional<Review> getUserReview(@PathVariable int movieId, @PathVariable String username) {
        return reviewService.getUserReviewForMovie(movieId, username);
    }

    @PostMapping
    public Review addOrUpdateReview(@RequestBody Review review) {
        return reviewService.addOrUpdateReview(review);
    }

    @DeleteMapping("/{id}")
    public void deleteReview(@PathVariable int id) {
        reviewService.deleteReview(id);
    }

    @GetMapping("/user/{name}")
    public List<Review> getByUser(@PathVariable String name) {
        return reviewService.getReviewsByReviewerName(name);
    }

    @GetMapping("/leaderboard")
    public List<Map<String, Object>> getLeaderboard() {
        return reviewService.getTopReviewers().stream()
            .map(row -> Map.of("name", row[0], "count", row[1]))
            .collect(java.util.stream.Collectors.toList());
    }
}