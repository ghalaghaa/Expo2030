package sa.expo.riyadh.model;

import jakarta.persistence.*;

@Entity
public class Stat {
    @Id @GeneratedValue
    private Long id;
    @Column(name = "stat_value")
    private String value;
    private String label;
    private int sortOrder;

    protected Stat() {}
    public Stat(String value, String label, int sortOrder) {
        this.value = value; this.label = label; this.sortOrder = sortOrder;
    }
    public Long getId() { return id; }
    public String getValue() { return value; }
    public String getLabel() { return label; }
    public int getSortOrder() { return sortOrder; }
}
