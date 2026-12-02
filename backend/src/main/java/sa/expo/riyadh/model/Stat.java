package sa.expo.riyadh.model;

import jakarta.persistence.*;

@Entity
public class Stat {
    @Id @GeneratedValue
    private Long id;
    @Column(name = "stat_value")
    private String value;
    private String label;
    private String labelEn;
    private int sortOrder;

    protected Stat() {}
    public Stat(String value, String label, String labelEn, int sortOrder) {
        this.value = value; this.label = label; this.labelEn = labelEn; this.sortOrder = sortOrder;
    }

    public record View(Long id, String value, String label) {}
    public View view(Lang lang) { return new View(id, value, lang.pick(label, labelEn)); }

    public int getSortOrder() { return sortOrder; }
}
