package backend.repository;
import java.util.Optional;
import backend.model.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Integer> {
    List<Movie> findByGenreAndIdNot(String genre, int id);
    Optional<Movie> findByTmdbIdAndType(int tmdbId, String type);
    List<Movie> findByGenreIgnoreCase(String genre);

    List<Movie> findByCategory(String category);
}