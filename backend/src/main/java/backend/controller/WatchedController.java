package backend.controller;

import backend.service.WatchedService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/watched")
@CrossOrigin(origins = "http://localhost:5173")
public class WatchedController {

    @Autowired
    private WatchedService watchedService;

    @GetMapping("/check/{userId}/{movieId}")
    public boolean check(@PathVariable int userId, @PathVariable int movieId) {
        return watchedService.isWatched(userId, movieId);
    }

    @PostMapping("/mark")
    public String mark(@RequestBody Map<String, Integer> body) {
        return watchedService.markWatched(body.get("userId"), body.get("movieId"));
    }

    @DeleteMapping("/unmark")
    public void unmark(@RequestBody Map<String, Integer> body) {
        watchedService.unmarkWatched(body.get("userId"), body.get("movieId"));
    }

    @GetMapping("/{userId}")
    public java.util.List<backend.model.Watched> getWatched(@PathVariable int userId) {
        return watchedService.getWatchedList(userId);
    }
}