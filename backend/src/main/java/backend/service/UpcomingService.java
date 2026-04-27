package backend.service;

import backend.model.Upcoming;
import backend.repository.UpcomingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UpcomingService {

    @Autowired
    private UpcomingRepository upcomingRepository;

    public List<Upcoming> getAllUpcoming() {
        return upcomingRepository.findAll();
    }
}