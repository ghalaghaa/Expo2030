package sa.expo.riyadh.model;

import jakarta.persistence.*;

@Entity
public class FaqItem {
    @Id @GeneratedValue
    private Long id;
    private String question;
    private String questionEn;
    @Column(length = 1000)
    private String answer;
    @Column(length = 1000)
    private String answerEn;
    private int sortOrder;

    protected FaqItem() {}
    public FaqItem(String question, String questionEn, String answer, String answerEn, int sortOrder) {
        this.question = question; this.questionEn = questionEn; this.answer = answer; this.answerEn = answerEn;
        this.sortOrder = sortOrder;
    }

    public record View(Long id, String question, String answer) {}
    public View view(Lang lang) { return new View(id, lang.pick(question, questionEn), lang.pick(answer, answerEn)); }

    public int getSortOrder() { return sortOrder; }
}
