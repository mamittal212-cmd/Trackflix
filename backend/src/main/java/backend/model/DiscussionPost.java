package backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "discussion_posts")
public class DiscussionPost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "discussion_id")
    private int discussionId;

    @Column(name = "user_id")
    private int userId;

    private String content;

    @Column(name = "created_at")
    private LocalDateTime createdAt;
}