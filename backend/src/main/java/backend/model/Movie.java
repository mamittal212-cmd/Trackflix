package backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "movies")
public class Movie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String category;
    private String title;

    @Column(columnDefinition = "LONGTEXT")
    private String description;

    private String genre;

    @Column(name = "release_year")
    private int releaseYear;

    @Column(name = "tmdb_id")
    private int tmdbId;

    private String type;

    @Column(name = "poster_url")
    private String posterUrl;

    @Column(name = "trailer_url")
    private String trailerUrl;

    private double rating;
}