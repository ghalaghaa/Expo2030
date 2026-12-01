package sa.expo.riyadh.model;

import jakarta.persistence.*;

@Entity
public class FaqItem {
    @Id @GeneratedValue
    private Long id;
    private String question;
    @Column(length = 1000)
    private String answer;
    private int sortOrder;

    protected FaqItem() {}
    public FaqItem(String question, String answer, int sortOrder) {
        this.question = question; this.answer = answer; this.sortOrder = sortOrder;
    }
    public Long getId() { return id; }
    public String getQuestion() { return question; }
    public String getAnswer() { return answer; }
    public int getSortOrder() { return sortOrder; }
}
