package backend.service;

import backend.model.Movie;
import backend.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MovieService {

    @Autowired
    private MovieRepository movieRepository;

    // Get all movies
    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    // Get one movie by id
    public Optional<Movie> getMovieById(int id) {
        return movieRepository.findById(id);
    }

    // Add a new movie
    public Movie addMovie(Movie movie) {
        return movieRepository.save(movie);
    }

    // Delete a movie
    public void deleteMovie(int id) {
        movieRepository.deleteById(id);
    }

    // Get recommendations by genre, excluding current movie
    public List<Movie> getRecommendations(String genre, int excludeId) {
        return movieRepository.findByGenreAndIdNot(genre, excludeId);
    }

    public List<Movie> getMoviesByCategory(String category) {
    return movieRepository.findByCategory(category);
}

    public List<Movie> getMoviesByGenre(String genre) {
    return movieRepository.findByGenreIgnoreCase(genre);
}
}