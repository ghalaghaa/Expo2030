package sa.expo.riyadh.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class NewsArticle {
    @Id @GeneratedValue
    private Long id;
    private String title;
    private String titleEn;
    /** Category key: "international" or "milestones" */
    private String category;
    private String categoryLabel;
    private String categoryLabelEn;
    private LocalDate publishedOn;
    private String imageUrl;

    protected NewsArticle() {}
    public NewsArticle(String title, String titleEn, String category, String categoryLabel, String categoryLabelEn,
                       LocalDate publishedOn, String imageUrl) {
        this.title = title; this.titleEn = titleEn; this.category = category;
        this.categoryLabel = categoryLabel; this.categoryLabelEn = categoryLabelEn;
        this.publishedOn = publishedOn; this.imageUrl = imageUrl;
    }

    public record View(Long id, String title, String category, String categoryLabel, LocalDate publishedOn, String imageUrl) {}
    public View view(Lang lang) {
        return new View(id, lang.pick(title, titleEn), category, lang.pick(categoryLabel, categoryLabelEn), publishedOn, imageUrl);
    }

    public String getCategory() { return category; }
    public LocalDate getPublishedOn() { return publishedOn; }
}
