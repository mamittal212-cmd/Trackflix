package backend.service;

import backend.model.Review;
import backend.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    public List<Review> getReviewsByMovieId(int movieId) {
        return reviewRepository.findByMovieId(movieId);
    }

    public Optional<Review> getUserReviewForMovie(int movieId, String username) {
        return reviewRepository.findByMovieIdAndReviewerName(movieId, username);
    }

    public Review addOrUpdateReview(Review review) {
        Optional<Review> existing = reviewRepository
            .findByMovieIdAndReviewerName(review.getMovieId(), review.getReviewerName());
        existing.ifPresent(r -> review.setId(r.getId()));
        return reviewRepository.save(review);
    }

    public void deleteReview(int id) {
        reviewRepository.deleteById(id);
    }

    public List<Review> getReviewsByReviewerName(String name) {
        return reviewRepository.findByReviewerName(name);
    }

    public List<Object[]> getTopReviewers() {
        return reviewRepository.findTopReviewers();
    }
}