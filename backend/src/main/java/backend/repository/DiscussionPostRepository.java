package backend.repository;

import backend.model.DiscussionPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DiscussionPostRepository extends JpaRepository<DiscussionPost, Integer> {
    List<DiscussionPost> findByDiscussionId(int discussionId);
}