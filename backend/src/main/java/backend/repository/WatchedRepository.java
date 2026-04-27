package backend.repository;

import backend.model.Watched;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface WatchedRepository extends JpaRepository<Watched, Integer> {
    Optional<Watched> findByUserIdAndMovieId(int userId, int movieId);
    List<Watched> findByUserId(int userId);
    void deleteByUserIdAndMovieId(int userId, int movieId);
}