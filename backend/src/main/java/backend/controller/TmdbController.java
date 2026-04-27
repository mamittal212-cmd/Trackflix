package backend.controller;

import backend.service.TmdbService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tmdb")
@CrossOrigin(origins = "http://localhost:5173")
public class TmdbController {

    @Autowired
    private TmdbService tmdbService;

    @PostMapping("/sync/movies")
    public String syncMovies() { return tmdbService.syncPopularMovies(); }

    @PostMapping("/sync/series")
    public String syncSeries() { return tmdbService.syncPopularSeries(); }

    @PostMapping("/sync/trending/movies")
    public String syncTrendingMovies() { return tmdbService.syncTrendingMovies(); }

    @PostMapping("/sync/trending/series")
    public String syncTrendingSeries() { return tmdbService.syncTrendingSeries(); }

    @PostMapping("/sync/toprated/movies")
    public String syncTopRatedMovies() { return tmdbService.syncTopRatedMovies(); }

    @PostMapping("/sync/toprated/series")
    public String syncTopRatedSeries() { return tmdbService.syncTopRatedSeries(); }

    @PostMapping("/sync/upcoming")
    public String syncUpcoming() { return tmdbService.syncUpcoming(); }

    @PostMapping("/sync/all")
    public String syncAll() {
        return tmdbService.syncPopularMovies() + " | " +
               tmdbService.syncPopularSeries() + " | " +
               tmdbService.syncTrendingMovies() + " | " +
               tmdbService.syncTrendingSeries() + " | " +
               tmdbService.syncTopRatedMovies() + " | " +
               tmdbService.syncTopRatedSeries() + " | " +
               tmdbService.syncUpcoming();
    }

    @GetMapping("/trailer/{tmdbId}")
    public String getTrailer(@PathVariable int tmdbId, @RequestParam String type) {
        return tmdbService.getTrailerKey(tmdbId, type);
    }
}