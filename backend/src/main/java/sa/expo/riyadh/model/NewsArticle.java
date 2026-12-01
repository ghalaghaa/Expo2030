package sa.expo.riyadh.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class NewsArticle {
    @Id @GeneratedValue
    private Long id;
    private String title;
    /** Category key: "international" or "milestones" */
    private String category;
    private String categoryLabel;
    private LocalDate publishedOn;
    private String imageUrl;

    protected NewsArticle() {}
    public NewsArticle(String title, String category, String categoryLabel, LocalDate publishedOn, String imageUrl) {
        this.title = title; this.category = category; this.categoryLabel = categoryLabel;
        this.publishedOn = publishedOn; this.imageUrl = imageUrl;
    }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getCategory() { return category; }
    public String getCategoryLabel() { return categoryLabel; }
    public LocalDate getPublishedOn() { return publishedOn; }
    public String getImageUrl() { return imageUrl; }
}
