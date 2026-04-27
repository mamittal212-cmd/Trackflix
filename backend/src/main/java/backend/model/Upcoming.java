package backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "upcoming")
public class Upcoming {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String title;
    @Column(columnDefinition = "TEXT")
    private String description;
    private String genre;
    private String type;

    @Column(name = "expected_release")
    private LocalDate expectedRelease;

    @Column(name = "poster_url")
    private String posterUrl;

    
}