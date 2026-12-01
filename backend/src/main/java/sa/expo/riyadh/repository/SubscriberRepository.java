package sa.expo.riyadh.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sa.expo.riyadh.model.Subscriber;

public interface SubscriberRepository extends JpaRepository<Subscriber, Long> {
    boolean existsByEmailIgnoreCase(String email);
}
