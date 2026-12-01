package sa.expo.riyadh.controller;

import org.springframework.web.bind.annotation.*;
import sa.expo.riyadh.model.*;
import sa.expo.riyadh.repository.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api")
public class ContentController {

    /** Opening day of the exhibition, used by the hero countdown. */
    public static final LocalDate OPENING_DATE = LocalDate.of(2030, 10, 1);

    private final StatRepository stats;
    private final ThemeRepository themes;
    private final ParticipationOptionRepository participation;
    private final NewsArticleRepository news;
    private final FaqItemRepository faq;
    private final StoryChapterRepository story;

    public ContentController(StatRepository stats, ThemeRepository themes,
                             ParticipationOptionRepository participation, NewsArticleRepository news,
                             FaqItemRepository faq, StoryChapterRepository story) {
        this.stats = stats;
        this.themes = themes;
        this.participation = participation;
        this.news = news;
        this.faq = faq;
        this.story = story;
    }

    public record EventInfo(LocalDate openingDate, LocalDate closingDate) {}

    @GetMapping("/event")
    public EventInfo event() {
        return new EventInfo(OPENING_DATE, LocalDate.of(2031, 3, 31));
    }

    @GetMapping("/stats")
    public List<Stat> stats() { return stats.findAllByOrderBySortOrderAsc(); }

    @GetMapping("/themes")
    public List<Theme> themes() { return themes.findAllByOrderBySortOrderAsc(); }

    @GetMapping("/participation")
    public List<ParticipationOption> participation() { return participation.findAllByOrderBySortOrderAsc(); }

    @GetMapping("/story")
    public List<StoryChapter> story() { return story.findAllByOrderBySortOrderAsc(); }

    @GetMapping("/faq")
    public List<FaqItem> faq() { return faq.findAllByOrderBySortOrderAsc(); }

    @GetMapping("/news")
    public List<NewsArticle> news(@RequestParam(required = false) String category) {
        if (category == null || category.isBlank() || category.equals("all")) {
            return news.findAllByOrderByPublishedOnDesc();
        }
        return news.findByCategoryOrderByPublishedOnDesc(category);
    }
}
