package backend.repository;

import backend.model.Watchlist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface WatchlistRepository extends JpaRepository<Watchlist, Integer> {
    List<Watchlist> findByUserId(int userId);
    Optional<Watchlist> findByUserIdAndMovieId(int userId, int movieId);
    void deleteByUserIdAndMovieId(int userId, int movieId);
}