package backend.service;

import backend.model.Watchlist;
import backend.repository.WatchlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class WatchlistService {

    @Autowired
    private WatchlistRepository watchlistRepository;

    public List<Watchlist> getWatchlist(int userId) {
        return watchlistRepository.findByUserId(userId);
    }

    public String addToWatchlist(int userId, int movieId) {
        if (watchlistRepository.findByUserIdAndMovieId(userId, movieId).isPresent()) {
            return "ALREADY_EXISTS";
        }
        Watchlist item = new Watchlist();
        item.setUserId(userId);
        item.setMovieId(movieId);
        watchlistRepository.save(item);
        return "ADDED";
    }

    @Transactional
    public void removeFromWatchlist(int userId, int movieId) {
        watchlistRepository.deleteByUserIdAndMovieId(userId, movieId);
    }

    public boolean isInWatchlist(int userId, int movieId) {
        return watchlistRepository.findByUserIdAndMovieId(userId, movieId).isPresent();
    }
}