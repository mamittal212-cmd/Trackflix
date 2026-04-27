package backend.service;

import backend.model.Movie;
import backend.model.Upcoming;
import backend.repository.MovieRepository;
import backend.repository.UpcomingRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class TmdbService {

    @Value("${tmdb.api.key}")
    private String apiKey;

    private final String BASE_URL = "https://api.themoviedb.org/3";
    private final String IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private UpcomingRepository upcomingRepository;

    private String fetchFromTmdb(String endpoint) throws Exception {
        URL url = new URL(BASE_URL + endpoint);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setRequestMethod("GET");
        conn.setRequestProperty("Accept", "application/json");
        conn.setConnectTimeout(10000);
        conn.setReadTimeout(10000);
        BufferedReader reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = reader.readLine()) != null) sb.append(line);
        reader.close();
        return sb.toString();
    }

   private List<Movie> fetchMoviePages(String endpoint, String type, int pages, String category) {
    List<Movie> all = new ArrayList<>();
    for (int page = 1; page <= pages; page++) {
        try {
            String response = fetchFromTmdb(endpoint + "?api_key=" + apiKey + "&language=en-US&page=" + page);
            ObjectMapper mapper = new ObjectMapper();
            JsonNode results = mapper.readTree(response).get("results");
            for (JsonNode node : results) {
                try {
                    Movie movie = new Movie();
                    boolean isSeries = type.equals("series");
                    movie.setTitle(isSeries ? node.get("name").asText() : node.get("title").asText());
                    movie.setDescription(node.get("overview").asText());
                    String dateField = isSeries ? "first_air_date" : "release_date";
                    String date = node.get(dateField).asText();
                    movie.setReleaseYear(date.length() >= 4 ? Integer.parseInt(date.substring(0, 4)) : 0);
                    movie.setType(type);
                    movie.setRating(node.get("vote_average").asDouble());
                    JsonNode poster = node.get("poster_path");
                    movie.setPosterUrl(poster == null || poster.isNull() ? "" : IMAGE_BASE + poster.asText());
                    movie.setTrailerUrl("");
                    movie.setTmdbId(node.get("id").asInt());
                    movie.setCategory(category);
                    JsonNode genres = node.get("genre_ids");
                    movie.setGenre(genres != null && genres.size() > 0 ? getGenreName(genres.get(0).asInt()) : "General");
                    all.add(movie);
                } catch (Exception ignored) {}
            }
        } catch (Exception e) {
            System.out.println("Error on page " + page + ": " + e.getMessage());
        }
    }
    return all;
}

    public String syncPopularMovies() {
    List<Movie> movies = fetchMoviePages("/movie/popular", "movie", 5, "popular");
    for (Movie movie : movies) {
    if (movieRepository.findByTmdbIdAndType(movie.getTmdbId(), movie.getType()).isEmpty()) {
        movieRepository.save(movie);
    }
}
    return "Synced " + movies.size() + " popular movies!";
}

public String syncPopularSeries() {
    List<Movie> series = fetchMoviePages("/tv/popular", "series", 5, "popular");
    for (Movie movie : series) {
    if (movieRepository.findByTmdbIdAndType(movie.getTmdbId(), movie.getType()).isEmpty()) {
        movieRepository.save(movie);
    }
}
    return "Synced " + series.size() + " popular series!";
}

public String syncTrendingMovies() {
    List<Movie> movies = fetchMoviePages("/trending/movie/week", "movie", 3, "trending");
    for (Movie movie : movies) {
    if (movieRepository.findByTmdbIdAndType(movie.getTmdbId(), movie.getType()).isEmpty()) {
        movieRepository.save(movie);
    }
}
    return "Synced " + movies.size() + " trending movies!";
}

public String syncTrendingSeries() {
    List<Movie> series = fetchMoviePages("/trending/tv/week", "series", 3, "trending");
   for (Movie movie : series) {
    if (movieRepository.findByTmdbIdAndType(movie.getTmdbId(), movie.getType()).isEmpty()) {
        movieRepository.save(movie);
    }
}
    return "Synced " + series.size() + " trending series!";
}

public String syncTopRatedMovies() {
    List<Movie> movies = fetchMoviePages("/movie/top_rated", "movie", 3, "toprated");
    for (Movie movie : movies) {
    if (movieRepository.findByTmdbIdAndType(movie.getTmdbId(), movie.getType()).isEmpty()) {
        movieRepository.save(movie);
    }
}
    return "Synced " + movies.size() + " top rated movies!";
}

public String syncTopRatedSeries() {
    List<Movie> series = fetchMoviePages("/tv/top_rated", "series", 3, "toprated");
    for (Movie movie : series) {
    if (movieRepository.findByTmdbIdAndType(movie.getTmdbId(), movie.getType()).isEmpty()) {
        movieRepository.save(movie);
    }
}
    return "Synced " + series.size() + " top rated series!";
}

    public String syncUpcoming() {
        try {
            List<Upcoming> upcomingList = new ArrayList<>();
            for (int page = 1; page <= 3; page++) {
                String response = fetchFromTmdb("/movie/upcoming?api_key=" + apiKey + "&language=en-US&page=" + page);
                ObjectMapper mapper = new ObjectMapper();
                JsonNode results = mapper.readTree(response).get("results");
                for (JsonNode node : results) {
                    try {
                        Upcoming upcoming = new Upcoming();
                        upcoming.setTitle(node.get("title").asText());
                        upcoming.setDescription(node.get("overview").asText());
                        upcoming.setType("movie");
                        JsonNode genres = node.get("genre_ids");
                        upcoming.setGenre(genres != null && genres.size() > 0 ? getGenreName(genres.get(0).asInt()) : "General");
                        JsonNode poster = node.get("poster_path");
                        upcoming.setPosterUrl(poster == null || poster.isNull() ? "" : IMAGE_BASE + poster.asText());
                        String releaseDate = node.get("release_date").asText();
                        if (!releaseDate.isEmpty()) upcoming.setExpectedRelease(LocalDate.parse(releaseDate));
                        upcomingList.add(upcoming);
                    } catch (Exception ignored) {}
                }
            }
            upcomingRepository.saveAll(upcomingList);
            return "Synced " + upcomingList.size() + " upcoming!";
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }

    public String getTrailerKey(int tmdbId, String type) {
        try {
            String mediaType = type.equals("series") ? "tv" : "movie";
            String response = fetchFromTmdb("/" + mediaType + "/" + tmdbId + "/videos?api_key=" + apiKey);
            ObjectMapper mapper = new ObjectMapper();
            JsonNode results = mapper.readTree(response).get("results");
            for (JsonNode node : results) {
                if (node.get("type").asText().equals("Trailer") &&
                    node.get("site").asText().equals("YouTube")) {
                    return node.get("key").asText();
                }
            }
            for (JsonNode node : results) {
                if (node.get("type").asText().equals("Teaser") &&
                    node.get("site").asText().equals("YouTube")) {
                    return node.get("key").asText();
                }
            }
            return "";
        } catch (Exception e) {
            return "";
        }
    }

    private String getGenreName(int id) {
        return switch (id) {
            case 28 -> "Action";
            case 12 -> "Adventure";
            case 16 -> "Animation";
            case 35 -> "Comedy";
            case 80 -> "Crime";
            case 99 -> "Documentary";
            case 18 -> "Drama";
            case 10751 -> "Family";
            case 14 -> "Fantasy";
            case 36 -> "History";
            case 27 -> "Horror";
            case 10402 -> "Music";
            case 9648 -> "Mystery";
            case 10749 -> "Romance";
            case 878 -> "Sci-Fi";
            case 53 -> "Thriller";
            case 10752 -> "War";
            case 37 -> "Western";
            case 10759 -> "Action & Adventure";
            case 10765 -> "Sci-Fi & Fantasy";
            default -> "General";
        };
    }
}