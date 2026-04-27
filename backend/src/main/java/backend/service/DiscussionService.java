package backend.service;

import backend.model.Discussion;
import backend.model.DiscussionPost;
import backend.repository.DiscussionRepository;
import backend.repository.DiscussionPostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DiscussionService {

    @Autowired
    private DiscussionRepository discussionRepository;

    @Autowired
    private DiscussionPostRepository discussionPostRepository;

    public List<Discussion> getDiscussionsByMovieId(int movieId) {
        return discussionRepository.findByMovieId(movieId);
    }

    public Discussion createDiscussion(Discussion discussion) {
        return discussionRepository.save(discussion);
    }

    public List<DiscussionPost> getPostsByDiscussionId(int discussionId) {
        return discussionPostRepository.findByDiscussionId(discussionId);
    }

    public DiscussionPost addPost(DiscussionPost post) {
        return discussionPostRepository.save(post);
    }

    public List<Discussion> getDiscussionsByUserId(int userId) {
    return discussionRepository.findByUserId(userId);
}
}