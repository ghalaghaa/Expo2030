package sa.expo.riyadh.model;

import jakarta.persistence.*;

@Entity
public class ParticipationOption {
    @Id @GeneratedValue
    private Long id;
    private String title;
    private String description;
    private String imageUrl;
    private int sortOrder;

    protected ParticipationOption() {}
    public ParticipationOption(String title, String description, String imageUrl, int sortOrder) {
        this.title = title; this.description = description; this.imageUrl = imageUrl; this.sortOrder = sortOrder;
    }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getImageUrl() { return imageUrl; }
    public int getSortOrder() { return sortOrder; }
}
