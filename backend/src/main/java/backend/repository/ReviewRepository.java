package backend.repository;

import backend.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Integer> {
    List<Review> findByMovieId(int movieId);
    List<Review> findByReviewerName(String reviewerName);
    Optional<Review> findByMovieIdAndReviewerName(int movieId, String reviewerName);

    @Query("SELECT r.reviewerName, COUNT(r) as reviewCount FROM Review r GROUP BY r.reviewerName ORDER BY reviewCount DESC")
    List<Object[]> findTopReviewers();
}