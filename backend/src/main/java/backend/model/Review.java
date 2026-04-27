package backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "reviews")
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "movie_id")
    private int movieId;

    @Column(name = "reviewer_name")
    private String reviewerName;

    @Column(name = "rating_label")
    private String ratingLabel;

    @Column(name = "review_text")
    private String reviewText;
    @Column(name = "created_at")
private java.time.LocalDateTime createdAt;
}