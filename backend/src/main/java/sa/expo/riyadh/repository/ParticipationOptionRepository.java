package sa.expo.riyadh.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sa.expo.riyadh.model.ParticipationOption;

public interface ParticipationOptionRepository extends JpaRepository<ParticipationOption, Long> {
    java.util.List<ParticipationOption> findAllByOrderBySortOrderAsc();
}
