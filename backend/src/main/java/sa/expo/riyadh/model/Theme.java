package sa.expo.riyadh.model;

import jakarta.persistence.*;

@Entity
public class Theme {
    @Id @GeneratedValue
    private Long id;
    private String title;
    private String titleEn;
    @Column(length = 1000)
    private String description;
    @Column(length = 1000)
    private String descriptionEn;
    /** Accent colour of the theme's diamond marker */
    private String color;
    private int sortOrder;

    protected Theme() {}
    public Theme(String title, String titleEn, String description, String descriptionEn, String color, int sortOrder) {
        this.title = title; this.titleEn = titleEn; this.description = description; this.descriptionEn = descriptionEn;
        this.color = color; this.sortOrder = sortOrder;
    }

    public record View(Long id, String title, String description, String color) {}
    public View view(Lang lang) { return new View(id, lang.pick(title, titleEn), lang.pick(description, descriptionEn), color); }

    public int getSortOrder() { return sortOrder; }
}
