package sa.expo.riyadh.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sa.expo.riyadh.model.NewsArticle;

public interface NewsArticleRepository extends JpaRepository<NewsArticle, Long> {
    java.util.List<NewsArticle> findAllByOrderByPublishedOnDesc();
    java.util.List<NewsArticle> findByCategoryOrderByPublishedOnDesc(String category);
}
