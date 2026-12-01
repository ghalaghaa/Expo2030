package sa.expo.riyadh.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sa.expo.riyadh.model.Stat;

public interface StatRepository extends JpaRepository<Stat, Long> {
    java.util.List<Stat> findAllByOrderBySortOrderAsc();
}
