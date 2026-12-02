package sa.expo.riyadh.model;

import jakarta.persistence.*;

@Entity
public class ParticipationOption {
    @Id @GeneratedValue
    private Long id;
    private String title;
    private String titleEn;
    private String description;
    private String descriptionEn;
    private String imageUrl;
    private int sortOrder;

    protected ParticipationOption() {}
    public ParticipationOption(String title, String titleEn, String description, String descriptionEn, String imageUrl, int sortOrder) {
        this.title = title; this.titleEn = titleEn; this.description = description; this.descriptionEn = descriptionEn;
        this.imageUrl = imageUrl; this.sortOrder = sortOrder;
    }

    public record View(Long id, String title, String description, String imageUrl) {}
    public View view(Lang lang) { return new View(id, lang.pick(title, titleEn), lang.pick(description, descriptionEn), imageUrl); }

    public int getSortOrder() { return sortOrder; }
}
