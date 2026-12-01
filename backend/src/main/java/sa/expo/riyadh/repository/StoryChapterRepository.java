package sa.expo.riyadh.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sa.expo.riyadh.model.StoryChapter;

public interface StoryChapterRepository extends JpaRepository<StoryChapter, Long> {
    java.util.List<StoryChapter> findAllByOrderBySortOrderAsc();
}
