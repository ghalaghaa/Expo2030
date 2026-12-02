package sa.expo.riyadh.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import sa.expo.riyadh.model.*;
import sa.expo.riyadh.repository.*;

import java.time.LocalDate;
import java.util.List;

/** Seeds the in-memory database with the site's content (Arabic + English) on startup. */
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
                new Stat("42+", "مليون زيارة متوقعة", "million expected visits", 1),
                new Stat("197", "دولة مشاركة", "participating countries", 2),
                new Stat("226", "جناحاً", "pavilions", 3),
                new Stat("6~", "ملايين م² مساحة الموقع", "million m² site area", 4)));

        story.saveAll(List.of(
                new StoryChapter("170+", "عاماً من الأفكار", "years of ideas",
                        "من لندن 1851 إلى أوساكا 2025، كل نسخة من إكسبو تركت أثراً غيّر طريقة عيش العالم.",
                        "From London 1851 to Osaka 2025, every edition of Expo has left a mark that changed the way the world lives.",
                        IMG + "story-1.jpg", 1),
                new StoryChapter("2030", "الرياض تجمع العالم", "Riyadh brings the world together",
                        "تستضيف الرياض المعرض الدولي ستة أشهر، من 1 أكتوبر 2030 حتى 31 مارس 2031، تحت شعار «رؤية للمستقبل».",
                        "Riyadh hosts the World Expo for six months, from 1 October 2030 to 31 March 2031, under the theme “Foresight for Tomorrow”.",
                        IMG + "story-2.jpg", 2),
                new StoryChapter("197", "دولة مشاركة", "participating countries",
                        "إلى جانب 29 منظمة دولية، ليكون من أكثر معارض إكسبو تمثيلاً للعالم في التاريخ.",
                        "Alongside 29 international organisations, making it one of the most representative Expos in history.",
                        IMG + "story-3.jpg", 3),
                new StoryChapter("5", "موضوعات، رؤية واحدة", "themes, one vision",
                        "التقنيات، والأرض، والإنسانية، والثقافة، والتعاون. لكل موضوع حيّه على أرض المعرض.",
                        "Technology, Earth, Humanity, Culture and Cooperation. Each theme has its own district on the Expo site.",
                        IMG + "map.jpg", 4),
                new StoryChapter("42+", "مليون زيارة", "million visits",
                        "بمعدل يومي يصل إلى 230 ألف زائر، في موقع يمتد على 6 ملايين متر مربع.",
                        "Up to 230,000 visitors a day, on a site spanning 6 million square metres.",
                        IMG + "story-5.jpg", 5)));

        themes.saveAll(List.of(
                new Theme("التقنيات", "Technology",
                        "استكشاف الفرص التي تولّدها التقنيات الحديثة وآفاقها المستقبلية، وكيفية توظيف الابتكار بمسؤولية لخدمة البشرية.",
                        "Exploring the opportunities new technologies create and where they lead, and how to put innovation to work responsibly for humanity.",
                        "#2342A0", 1),
                new Theme("الإنسانية", "Humanity",
                        "الاحتفاء بالإنسان وقدرته على التكيّف والإبداع، وتعزيز جودة الحياة للجميع.",
                        "Celebrating people, their ability to adapt and create, and better quality of life for everyone.",
                        "#8E1F22", 2),
                new Theme("الثقافة", "Culture",
                        "تلاقي الثقافات والحضارات في مساحة واحدة للحوار والتعلّم المتبادل.",
                        "Cultures and civilisations meeting in one place for dialogue and learning from one another.",
                        "#E07B2B", 3),
                new Theme("التعاون", "Cooperation",
                        "تعزيز فرص التعاون والعمل الجماعي بين الدول والمنظمات والأفراد لإيجاد حلول مستدامة للتحديات العالمية.",
                        "Strengthening cooperation between countries, organisations and individuals to find sustainable solutions to global challenges.",
                        "#E3B23C", 4),
                new Theme("الأرض", "Earth",
                        "حماية كوكبنا وموارده، وبناء مستقبل أكثر استدامة للأجيال القادمة.",
                        "Protecting our planet and its resources, and building a more sustainable future for generations to come.",
                        "#76B83A", 5)));

        participation.saveAll(List.of(
                new ParticipationOption("الدول المشاركة", "Participating countries",
                        "مثّل بلدك بثقافته وابتكاراته أمام العالم.", "Present your country’s culture and innovation to the world.",
                        IMG + "story-3.jpg", 1),
                new ParticipationOption("الشركاء والموردون", "Partners & suppliers",
                        "حلولك وخبراتك جزء من صناعة تجربة عالمية.", "Your solutions and expertise help build a world-class experience.",
                        IMG + "partners.jpg", 2),
                new ParticipationOption("المتطوعون", "Volunteers",
                        "كن في قلب الحدث وشارك في استقبال العالم.", "Be at the heart of the event and help welcome the world.",
                        IMG + "story-1.jpg", 3)));

        news.saveAll(List.of(
                new NewsArticle("سوريا توقّع عقد مشاركتها في إكسبو 2030 الرياض",
                        "Syria signs its participation contract for Expo 2030 Riyadh",
                        "international", "المشاركات الدولية", "International participation",
                        LocalDate.of(2026, 11, 5), IMG + "news-syria.jpg"),
                new NewsArticle("باكستان توقّع عقد مشاركتها مع تقدم استعداداتها للحدث العالمي",
                        "Pakistan signs its participation contract as preparations advance",
                        "international", "المشاركات الدولية", "International participation",
                        LocalDate.of(2026, 11, 5), IMG + "news-pakistan.jpg"),
                new NewsArticle("الولايات المتحدة الأميركية توقّع عقد مشاركتها في إكسبو 2030 الرياض",
                        "The United States signs its participation contract for Expo 2030 Riyadh",
                        "international", "المشاركات الدولية", "International participation",
                        LocalDate.of(2026, 10, 30), IMG + "news-usa.jpg"),
                new NewsArticle("أربعة أعوام على الموعد… إكسبو 2030 الرياض يستعد لاستقبال العالم",
                        "Four years to go… Expo 2030 Riyadh gets ready to welcome the world",
                        "milestones", "المحطات الرئيسية", "Milestones",
                        LocalDate.of(2026, 10, 1), IMG + "scrub.jpg")));

        faq.saveAll(List.of(
                new FaqItem("ما هو إكسبو 2030 الرياض؟", "What is Expo 2030 Riyadh?",
                        "منصة عالمية تجمع الدول والمبتكرين والمجتمعات لصياغة حلول للمستقبل، تُقام في الرياض ابتداءً من 1 أكتوبر 2030 تحت شعار «رؤية للمستقبل».",
                        "A global platform that brings countries, innovators and communities together to shape solutions for the future, held in Riyadh from 1 October 2030 under the theme “Foresight for Tomorrow”.", 1),
                new FaqItem("متى سيُقام المعرض؟", "When will the Expo take place?",
                        "على مدى ستة أشهر، من 1 أكتوبر 2030 حتى 31 مارس 2031.",
                        "Over six months, from 1 October 2030 to 31 March 2031.", 2),
                new FaqItem("أين يقع موقع إكسبو؟", "Where is the Expo site?",
                        "في شمال الرياض، على بُعد 10 دقائق من مطار الرياض، مع محطة خاصة في قطار الرياض الذي يضم ست خطوط و85 محطة.",
                        "In north Riyadh, 10 minutes from the airport, with its own station on the Riyadh Metro, which has six lines and 85 stations.", 3),
                new FaqItem("ما حجم موقع المعرض؟", "How big is the site?",
                        "نحو 6 ملايين متر مربع، منها 2 مليون متر مربع للمعرض، ويضم 226 جناحاً تمثّل الدول والمنظمات والمناطق.",
                        "About 6 million square metres, 2 million of them for the exhibition itself, with 226 pavilions representing countries, organisations and regions.", 4),
                new FaqItem("كم عدد الزوار المتوقع؟", "How many visitors are expected?",
                        "أكثر من 42 مليون زيارة خلال ستة أشهر، بمعدل يومي يصل إلى نحو 230 ألف زائر.",
                        "More than 42 million visits over six months, with up to about 230,000 visitors a day.", 5),
                new FaqItem("كيف يمكن للدول المشاركة؟", "How can countries take part?",
                        "بثلاثة نماذج: أجنحة البناء الذاتي، وأجنحة مستأجرة يبنيها إكسبو 2030 الرياض، وأجنحة برنامج الشراكة وفق نموذج «جناح لكل دولة».",
                        "Through three models: self-built pavilions, rented pavilions built by Expo 2030 Riyadh, and partnership-programme pavilions under a “pavilion for every country” model.", 6),
                new FaqItem("ماذا سيحدث للموقع بعد المعرض؟", "What happens to the site after the Expo?",
                        "سيتحوّل إلى قرية عالمية تدعم السياحة والأعمال والتبادل الثقافي.",
                        "It will become a global village supporting tourism, business and cultural exchange.", 7)));
    }
}
