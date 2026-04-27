package backend.service;

import backend.model.Watched;
import backend.repository.WatchedRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class WatchedService {

    @Autowired
    private WatchedRepository watchedRepository;

    public boolean isWatched(int userId, int movieId) {
        return watchedRepository.findByUserIdAndMovieId(userId, movieId).isPresent();
    }

    public String markWatched(int userId, int movieId) {
        if (watchedRepository.findByUserIdAndMovieId(userId, movieId).isPresent()) {
            return "ALREADY_WATCHED";
        }
        Watched watched = new Watched();
        watched.setUserId(userId);
        watched.setMovieId(movieId);
        watchedRepository.save(watched);
        return "MARKED";
    }

    @Transactional
    public void unmarkWatched(int userId, int movieId) {
        watchedRepository.deleteByUserIdAndMovieId(userId, movieId);
    }

    public List<Watched> getWatchedList(int userId) {
        return watchedRepository.findByUserId(userId);
    }
}