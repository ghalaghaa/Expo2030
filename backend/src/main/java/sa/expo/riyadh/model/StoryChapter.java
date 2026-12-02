package sa.expo.riyadh.model;

import jakarta.persistence.*;

/** One full-screen chapter of the scroll-driven "story" section. */
@Entity
public class StoryChapter {
    @Id @GeneratedValue
    private Long id;
    private String figure;
    private String title;
    private String titleEn;
    @Column(length = 1000)
    private String text;
    @Column(length = 1000)
    private String textEn;
    private String imageUrl;
    private int sortOrder;

    protected StoryChapter() {}
    public StoryChapter(String figure, String title, String titleEn, String text, String textEn, String imageUrl, int sortOrder) {
        this.figure = figure; this.title = title; this.titleEn = titleEn;
        this.text = text; this.textEn = textEn; this.imageUrl = imageUrl; this.sortOrder = sortOrder;
    }

    public record View(Long id, String figure, String title, String text, String imageUrl) {}
    public View view(Lang lang) { return new View(id, figure, lang.pick(title, titleEn), lang.pick(text, textEn), imageUrl); }

    public int getSortOrder() { return sortOrder; }
}
