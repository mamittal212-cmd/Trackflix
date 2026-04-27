package backend.controller;

import backend.model.Watchlist;
import backend.service.WatchlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/watchlist")
@CrossOrigin(origins = "http://localhost:5173")
public class WatchlistController {

    @Autowired
    private WatchlistService watchlistService;

    @GetMapping("/{userId}")
    public List<Watchlist> getWatchlist(@PathVariable int userId) {
        return watchlistService.getWatchlist(userId);
    }

    @PostMapping("/add")
    public String add(@RequestBody Map<String, Integer> body) {
        return watchlistService.addToWatchlist(body.get("userId"), body.get("movieId"));
    }

    @DeleteMapping("/remove")
    public void remove(@RequestBody Map<String, Integer> body) {
        watchlistService.removeFromWatchlist(body.get("userId"), body.get("movieId"));
    }

    @GetMapping("/check/{userId}/{movieId}")
    public boolean check(@PathVariable int userId, @PathVariable int movieId) {
        return watchlistService.isInWatchlist(userId, movieId);
    }
}