package sa.expo.riyadh.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import sa.expo.riyadh.model.*;
import sa.expo.riyadh.repository.*;

import java.time.LocalDate;
import java.util.List;

/** Seeds the in-memory database with the site's content on startup. */
@Component
public class DataSeeder implements CommandLineRunner {

    private static final String IMG = "assets/images/";

    private final StatRepository stats;
    private final ThemeRepository themes;
    private final ParticipationOptionRepository participation;
    private final NewsArticleRepository news;
    private final FaqItemRepository faq;
    private final StoryChapterRepository story;

    public DataSeeder(StatRepository stats, ThemeRepository themes, ParticipationOptionRepository participation,
                      NewsArticleRepository news, FaqItemRepository faq, StoryChapterRepository story) {
        this.stats = stats;
        this.themes = themes;
        this.participation = participation;
        this.news = news;
        this.faq = faq;
        this.story = story;
    }

    @Override
    public void run(String... args) {
        stats.saveAll(List.of(
                new Stat("42+", "مليون زيارة متوقعة", 1),
                new Stat("197", "دولة مشاركة", 2),
                new Stat("226", "جناحاً", 3),
                new Stat("6~", "ملايين م² مساحة الموقع", 4)));

        story.saveAll(List.of(
                new StoryChapter("170+", "عاماً من الأفكار",
                        "من لندن 1851 إلى أوساكا 2025، كل نسخة من إكسبو تركت أثراً غيّر طريقة عيش العالم.", IMG + "story-1.jpg", 1),
                new StoryChapter("2030", "الرياض تجمع العالم",
                        "تستضيف الرياض المعرض الدولي ستة أشهر، من 1 أكتوبر 2030 حتى 31 مارس 2031، تحت شعار «رؤية للمستقبل».", IMG + "story-2.jpg", 2),
                new StoryChapter("197", "دولة مشاركة",
                        "إلى جانب 29 منظمة دولية، ليكون من أكثر معارض إكسبو تمثيلاً للعالم في التاريخ.", IMG + "story-3.jpg", 3),
                new StoryChapter("5", "موضوعات، رؤية واحدة",
                        "التقنيات، والأرض، والإنسانية، والثقافة، والتعاون. لكل موضوع حيّه على أرض المعرض.", IMG + "map.jpg", 4),
                new StoryChapter("42+", "مليون زيارة",
                        "بمعدل يومي يصل إلى 230 ألف زائر، في موقع يمتد على 6 ملايين متر مربع.", IMG + "story-5.jpg", 5)));

        themes.saveAll(List.of(
                new Theme("التقنيات", "استكشاف الفرص التي تولّدها التقنيات الحديثة وآفاقها المستقبلية، وكيفية توظيف الابتكار بمسؤولية لخدمة البشرية.", "#2342A0", 1),
                new Theme("الإنسانية", "الاحتفاء بالإنسان وقدرته على التكيّف والإبداع، وتعزيز جودة الحياة للجميع.", "#8E1F22", 2),
                new Theme("الثقافة", "تلاقي الثقافات والحضارات في مساحة واحدة للحوار والتعلّم المتبادل.", "#E07B2B", 3),
                new Theme("التعاون", "تعزيز فرص التعاون والعمل الجماعي بين الدول والمنظمات والأفراد لإيجاد حلول مستدامة للتحديات العالمية.", "#E3B23C", 4),
                new Theme("الأرض", "حماية كوكبنا وموارده، وبناء مستقبل أكثر استدامة للأجيال القادمة.", "#76B83A", 5)));

        participation.saveAll(List.of(
                new ParticipationOption("الدول المشاركة", "مثّل بلدك بثقافته وابتكاراته أمام العالم.", IMG + "story-3.jpg", 1),
                new ParticipationOption("الشركاء والموردون", "حلولك وخبراتك جزء من صناعة تجربة عالمية.", IMG + "partners.jpg", 2),
                new ParticipationOption("المتطوعون", "كن في قلب الحدث وشارك في استقبال العالم.", IMG + "story-1.jpg", 3)));

        news.saveAll(List.of(
                new NewsArticle("سوريا توقّع عقد مشاركتها في إكسبو 2030 الرياض", "international", "المشاركات الدولية",
                        LocalDate.of(2026, 11, 5), IMG + "news-syria.jpg"),
                new NewsArticle("باكستان توقّع عقد مشاركتها مع تقدم استعداداتها للحدث العالمي", "international", "المشاركات الدولية",
                        LocalDate.of(2026, 11, 5), IMG + "news-pakistan.jpg"),
                new NewsArticle("الولايات المتحدة الأميركية توقّع عقد مشاركتها في إكسبو 2030 الرياض", "international", "المشاركات الدولية",
                        LocalDate.of(2026, 10, 30), IMG + "news-usa.jpg"),
                new NewsArticle("أربعة أعوام على الموعد… إكسبو 2030 الرياض يستعد لاستقبال العالم", "milestones", "المحطات الرئيسية",
                        LocalDate.of(2026, 10, 1), IMG + "scrub.jpg")));

        faq.saveAll(List.of(
                new FaqItem("ما هو إكسبو 2030 الرياض؟", "منصة عالمية تجمع الدول والمبتكرين والمجتمعات لصياغة حلول للمستقبل، تُقام في الرياض ابتداءً من 1 أكتوبر 2030 تحت شعار «رؤية للمستقبل».", 1),
                new FaqItem("متى سيُقام المعرض؟", "على مدى ستة أشهر، من 1 أكتوبر 2030 حتى 31 مارس 2031.", 2),
                new FaqItem("أين يقع موقع إكسبو؟", "في شمال الرياض، على بُعد 10 دقائق من مطار الرياض، مع محطة خاصة في قطار الرياض الذي يضم ست خطوط و85 محطة.", 3),
                new FaqItem("ما حجم موقع المعرض؟", "نحو 6 ملايين متر مربع، منها 2 مليون متر مربع للمعرض، ويضم 226 جناحاً تمثّل الدول والمنظمات والمناطق.", 4),
                new FaqItem("كم عدد الزوار المتوقع؟", "أكثر من 42 مليون زيارة خلال ستة أشهر، بمعدل يومي يصل إلى نحو 230 ألف زائر.", 5),
                new FaqItem("كيف يمكن للدول المشاركة؟", "بثلاثة نماذج: أجنحة البناء الذاتي، وأجنحة مستأجرة يبنيها إكسبو 2030 الرياض، وأجنحة برنامج الشراكة وفق نموذج «جناح لكل دولة».", 6),
                new FaqItem("ماذا سيحدث للموقع بعد المعرض؟", "سيتحوّل إلى قرية عالمية تدعم السياحة والأعمال والتبادل الثقافي.", 7)));
    }
}
