package backend.controller;

import backend.model.Upcoming;
import backend.service.UpcomingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/upcoming")
@CrossOrigin(origins = "http://localhost:5173")
public class UpcomingController {

    @Autowired
    private UpcomingService upcomingService;

    @GetMapping
    public List<Upcoming> getAllUpcoming() {
        return upcomingService.getAllUpcoming();
    }
}