package sa.expo.riyadh.model;

import jakarta.persistence.*;

@Entity
public class Theme {
    @Id @GeneratedValue
    private Long id;
    private String title;
    @Column(length = 1000)
    private String description;
    /** Accent colour of the theme's diamond marker */
    private String color;
    private int sortOrder;

    protected Theme() {}
    public Theme(String title, String description, String color, int sortOrder) {
        this.title = title; this.description = description; this.color = color; this.sortOrder = sortOrder;
    }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getColor() { return color; }
    public int getSortOrder() { return sortOrder; }
}
