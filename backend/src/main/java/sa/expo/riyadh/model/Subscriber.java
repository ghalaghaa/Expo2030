package sa.expo.riyadh.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class Subscriber {
    @Id @GeneratedValue
    private Long id;
    @Column(unique = true, nullable = false)
    private String email;
    private Instant subscribedAt = Instant.now();

    protected Subscriber() {}
    public Subscriber(String email) { this.email = email; }
    public Long getId() { return id; }
    public String getEmail() { return email; }
    public Instant getSubscribedAt() { return subscribedAt; }
}
