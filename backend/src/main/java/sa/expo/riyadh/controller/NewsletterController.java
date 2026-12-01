package sa.expo.riyadh.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import sa.expo.riyadh.model.Subscriber;
import sa.expo.riyadh.repository.SubscriberRepository;

import java.util.Map;

@RestController
@RequestMapping("/api/newsletter")
public class NewsletterController {

    private final SubscriberRepository subscribers;

    public NewsletterController(SubscriberRepository subscribers) {
        this.subscribers = subscribers;
    }

    public record SubscribeRequest(@NotBlank @Email String email) {}

    @PostMapping
    public ResponseEntity<Map<String, String>> subscribe(@Valid @RequestBody SubscribeRequest request) {
        String email = request.email().trim().toLowerCase();
        if (subscribers.existsByEmailIgnoreCase(email)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("message", "هذا البريد مشترك مسبقاً."));
        }
        subscribers.save(new Subscriber(email));
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "شكراً لاشتراكك! ستصلك آخر المستجدات."));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> invalid() {
        return ResponseEntity.badRequest().body(Map.of("message", "يرجى إدخال بريد إلكتروني صحيح."));
    }
}
