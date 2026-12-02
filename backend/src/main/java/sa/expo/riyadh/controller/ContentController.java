package sa.expo.riyadh.controller;

import org.springframework.web.bind.annotation.*;
import sa.expo.riyadh.model.*;
import sa.expo.riyadh.repository.*;

import java.time.LocalDate;
import java.util.List;

/** Site content. Every list endpoint takes {@code ?lang=ar|en} (Arabic by default). */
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
    public List<Stat.View> stats(@RequestParam(defaultValue = "ar") String lang) {
        Lang l = Lang.of(lang);
        return stats.findAllByOrderBySortOrderAsc().stream().map(s -> s.view(l)).toList();
    }

    @GetMapping("/story")
    public List<StoryChapter.View> story(@RequestParam(defaultValue = "ar") String lang) {
        Lang l = Lang.of(lang);
        return story.findAllByOrderBySortOrderAsc().stream().map(c -> c.view(l)).toList();
    }

    @GetMapping("/themes")
    public List<Theme.View> themes(@RequestParam(defaultValue = "ar") String lang) {
        Lang l = Lang.of(lang);
        return themes.findAllByOrderBySortOrderAsc().stream().map(t -> t.view(l)).toList();
    }

    @GetMapping("/participation")
    public List<ParticipationOption.View> participation(@RequestParam(defaultValue = "ar") String lang) {
        Lang l = Lang.of(lang);
        return participation.findAllByOrderBySortOrderAsc().stream().map(o -> o.view(l)).toList();
    }

    @GetMapping("/faq")
    public List<FaqItem.View> faq(@RequestParam(defaultValue = "ar") String lang) {
        Lang l = Lang.of(lang);
        return faq.findAllByOrderBySortOrderAsc().stream().map(q -> q.view(l)).toList();
    }

    @GetMapping("/news")
    public List<NewsArticle.View> news(@RequestParam(required = false) String category,
                                       @RequestParam(defaultValue = "ar") String lang) {
        Lang l = Lang.of(lang);
        List<NewsArticle> list = (category == null || category.isBlank() || category.equals("all"))
                ? news.findAllByOrderByPublishedOnDesc()
                : news.findByCategoryOrderByPublishedOnDesc(category);
        return list.stream().map(a -> a.view(l)).toList();
    }
}
