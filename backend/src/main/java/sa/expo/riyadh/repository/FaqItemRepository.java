package sa.expo.riyadh.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sa.expo.riyadh.model.FaqItem;

public interface FaqItemRepository extends JpaRepository<FaqItem, Long> {
    java.util.List<FaqItem> findAllByOrderBySortOrderAsc();
}
