package backend.controller;

import backend.model.Movie;
import backend.service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin(origins = "http://localhost:5173")
public class MovieController {

    @Autowired
    private MovieService movieService;

    // GET all movies
    @GetMapping
    public List<Movie> getAllMovies() {
        return movieService.getAllMovies();
    }

    // GET one movie by id
    @GetMapping("/{id}")
    public Optional<Movie> getMovieById(@PathVariable int id) {
        return movieService.getMovieById(id);
    }

    // POST - add a new movie
    @PostMapping
    public Movie addMovie(@RequestBody Movie movie) {
        return movieService.addMovie(movie);
    }

    // DELETE a movie
    @DeleteMapping("/{id}")
    public void deleteMovie(@PathVariable int id) {
        movieService.deleteMovie(id);
    }
    // GET recommendations
    @GetMapping("/{id}/recommendations")
    public List<Movie> getRecommendations(@PathVariable int id) {
        Movie movie = movieService.getMovieById(id).orElse(null);
        if (movie == null) return List.of();
        return movieService.getRecommendations(movie.getGenre(), id);
    }

    @GetMapping("/category/{category}")
public List<Movie> getByCategory(@PathVariable String category) {
    return movieService.getMoviesByCategory(category);

}
    @GetMapping("/genre/{genre}")
public List<Movie> getByGenre(@PathVariable String genre) {
    return movieService.getMoviesByGenre(genre);
}
}