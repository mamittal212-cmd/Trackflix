package backend.controller;

import backend.model.Discussion;
import backend.model.DiscussionPost;
import backend.service.DiscussionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/discussions")
@CrossOrigin(origins = "http://localhost:5173")
public class DiscussionController {

    @Autowired
    private DiscussionService discussionService;

    // Get all discussions for a movie
    @GetMapping("/movie/{movieId}")
    public List<Discussion> getByMovie(@PathVariable int movieId) {
        return discussionService.getDiscussionsByMovieId(movieId);
    }

    // Start a new discussion
    @PostMapping
    public Discussion createDiscussion(@RequestBody Discussion discussion) {
        return discussionService.createDiscussion(discussion);
    }

    // Get all replies for a discussion
    @GetMapping("/{discussionId}/posts")
    public List<DiscussionPost> getPosts(@PathVariable int discussionId) {
        return discussionService.getPostsByDiscussionId(discussionId);
    }

    // Add a reply to a discussion
    @PostMapping("/{discussionId}/posts")
    public DiscussionPost addPost(@PathVariable int discussionId, @RequestBody DiscussionPost post) {
        post.setDiscussionId(discussionId);
        return discussionService.addPost(post);
    }

    @GetMapping("/user/{userId}")
public List<Discussion> getByUser(@PathVariable int userId) {
    return discussionService.getDiscussionsByUserId(userId);
}
}