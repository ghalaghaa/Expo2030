package sa.expo.riyadh.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sa.expo.riyadh.model.Theme;

public interface ThemeRepository extends JpaRepository<Theme, Long> {
    java.util.List<Theme> findAllByOrderBySortOrderAsc();
}
