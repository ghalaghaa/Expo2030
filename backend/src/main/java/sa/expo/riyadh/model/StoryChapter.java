package sa.expo.riyadh.model;

import jakarta.persistence.*;

/** One full-screen chapter of the scroll-driven "story" section. */
@Entity
public class StoryChapter {
    @Id @GeneratedValue
    private Long id;
    private String figure;
    private String title;
    @Column(length = 1000)
    private String text;
    private String imageUrl;
    private int sortOrder;

    protected StoryChapter() {}
    public StoryChapter(String figure, String title, String text, String imageUrl, int sortOrder) {
        this.figure = figure; this.title = title; this.text = text; this.imageUrl = imageUrl; this.sortOrder = sortOrder;
    }
    public Long getId() { return id; }
    public String getFigure() { return figure; }
    public String getTitle() { return title; }
    public String getText() { return text; }
    public String getImageUrl() { return imageUrl; }
    public int getSortOrder() { return sortOrder; }
}
