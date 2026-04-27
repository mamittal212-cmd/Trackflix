package backend.repository;

import backend.model.Upcoming;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UpcomingRepository extends JpaRepository<Upcoming, Integer> {
}