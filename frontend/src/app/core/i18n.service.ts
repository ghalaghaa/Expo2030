import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';

export type Lang = 'ar' | 'en';

/** All interface text, in both languages. Content from the API is localised by the backend. */
const DICT = {
  ar: {
    'site.title': 'إكسبو 2030 الرياض | إعادة تصميم الموقع',
    'edu.badge': 'مشروع تعليمي — غير تابع لإكسبو 2030 الرياض',
    'edu.official': 'الموقع الرسمي',
    'brand.top': 'إكسبو 2030', 'brand.name': 'الرياض', 'brand.subTop': 'إكسبو', 'brand.sub': 'الدولي',
    'nav.about': 'عن المعرض الدولي', 'nav.participate': 'شارك معنا', 'nav.news': 'الأخبار', 'nav.faq': 'الأسئلة الشائعة',
    'nav.search': 'بحث', 'nav.menu': 'القائمة', 'nav.contact': 'تواصل معنا', 'nav.switch': 'EN', 'nav.switchLabel': 'English',

    'hero.title': 'الرياض تجمع العالم|برؤية للمستقبل',
    'hero.lead': 'من الأفكار إلى الإنجازات، نصنع الغد. ستة أشهر تستضيف فيها الرياض 197 دولة وأكثر من 42 مليون زيارة تحت شعار «رؤية للمستقبل».',
    'hero.join': 'شارك معنا', 'hero.explore': 'استكشف المعرض',
    'hero.countdown': 'العد التنازلي إلى 1 أكتوبر 2030', 'hero.years': 'سنوات', 'hero.months': 'أشهر', 'hero.days': 'أيام',

    'about.eyebrow': 'عن المعرض', 'about.title': 'منصة عالمية لكل من يصنع المستقبل',
    'about.text': 'إكسبو 2030 الرياض يجمع الدول والمبتكرين والمؤسسات والمتطوعين في مكان واحد، لتبادل الأفكار وبناء حلول لغدٍ أفضل للإنسان والكوكب.',

    'scrub.eyebrow': 'ما هو إكسبو الدولي',
    'scrub.text': 'منذ عام 1851، كشف إكسبو الدولي عن اختراعات غيّرت مسار التاريخ، من التلغراف والهاتف إلى برج إيفل وأجهزة الكمبيوتر الأولى. واليوم يطرح سؤالاً جوهرياً واحداً: كيف نستعد للغد معاً؟',
    'scrub.highlight': 'إكسبو|الدولي|للغد|معاً؟',

    'story.aria': 'قصة إكسبو', 'story.chapter': 'الفصل', 'story.rail': 'فصول القصة', 'story.hint': 'مرّر لتبدأ القصة ↓',

    'themes.eyebrow': 'اكتشف الوجهة', 'themes.title': 'العالم في مكان واحد.',
    'themes.text': 'وجهة تجمع الثقافات والابتكارات والتجارب، موزّعة على خمسة أحياء لكل موضوع من موضوعات «رؤية للمستقبل». مرّر المؤشر فوق الخريطة.',
    'themes.mapAlt': 'خريطة موقع إكسبو 2030 الرياض وأحياؤه الخمسة',
    'themes.count': 'الموضوع {n} من {total}', 'themes.mainLabel': 'الموضوع الرئيسي', 'themes.mainTitle': 'رؤية للمستقبل',
    'themes.mainText': 'خمسة موضوعات تشكّل أحياء الموقع: التقنيات، والإنسانية، والثقافة، والتعاون، والأرض.',

    'part.eyebrow': 'شارك في صناعة الغد', 'part.title': 'كن جزءًا من حدث عالمي.',
    'part.text': 'إكسبو 2030 الرياض هو منصة للجميع: دول ومبتكرون ومنظمات ومتطوعون وكل من يطمح لبناء مستقبل أفضل.',
    'part.all': 'جميع فرص المشاركة',

    'news.eyebrow': 'آخر المستجدات', 'news.title': 'رحلة 2030، لحظة بلحظة.', 'news.all': 'جميع الأخبار',
    'news.filter.all': 'الكل', 'news.filter.international': 'المشاركات الدولية', 'news.filter.milestones': 'العدّ التنازلي والمحطات الرئيسية',
    'news.empty': 'لا توجد أخبار في هذا التصنيف حالياً.',

    'faq.eyebrow': 'الأسئلة الشائعة', 'faq.title': 'كل ما تحتاج معرفته',
    'faq.sub': 'إجابات رسمية من الأسئلة الشائعة لإكسبو 2030 الرياض (مايو 2026).',

    'nl.eyebrow': 'النشرة الإخبارية', 'nl.title': 'من هنا يبدأ المستقبل.',
    'nl.text': 'تابع رحلتنا نحو إكسبو 2030 الرياض. احصل على آخر المستجدات وفرص المشاركة، بينما نستعد لاستقبال العالم في 2030.',
    'nl.placeholder': 'بريدك الإلكتروني', 'nl.subscribe': 'اشترك الآن', 'nl.sending': 'جارٍ الإرسال…',
    'nl.consent': 'هذا نموذج تجريبي ضمن مشروع تعليمي، ولا يُحفظ أي بريد إلكتروني.', 'nl.error': 'تعذّر الاشتراك، حاول مرة أخرى.',

    'footer.tagline': 'نجمع العالم لصناعة مستقبل الغد.', 'footer.location': 'الرياض، المملكة العربية السعودية',
    'footer.col1': 'كن جزءًا من الحدث', 'footer.col1.links': 'فرص المشاركة|الشراكات التجارية|تسجيل الموردين',
    'footer.col2': 'اكتشف إكسبو', 'footer.col2.links': 'عن إكسبو 2030 الرياض|الأخبار والمستجدات|الأسئلة الشائعة|تواصل معنا',
    'footer.col3': 'تابعنا', 'footer.col3.links': 'لينكدإن ↗|إنستغرام ↗|منصة إكس ↗',
    'footer.bie': 'المكتب الدولي للمعارض',
    'footer.bieText': 'يعد المكتب الدولي للمعارض المنظمة الحكومية الدولية المسؤولة عن الإشراف على معارض إكسبو الدولية وتنظيمها، وقد تأسس بموجب اتفاقية باريس لعام 1928.',
    'footer.rights': 'مشروع تعليمي لأغراض أكاديمية فقط، غير تابع لإكسبو 2030 الرياض أو المكتب الدولي للمعارض. الصور والعلامات ملك لأصحابها.', 'footer.terms': 'الشروط والأحكام', 'footer.privacy': 'سياسة الخصوصية',
    'credits.design': 'تصميم UI/UX', 'credits.designer': 'لينة البقمي',
    'credits.dev': 'تطوير Full-Stack', 'credits.developer': 'غلا النمري',
  },
  en: {
    'site.title': 'Expo 2030 Riyadh | Website Redesign',
    'edu.badge': 'Educational project — not affiliated with Expo 2030 Riyadh',
    'edu.official': 'Official site',
    'brand.top': 'EXPO 2030', 'brand.name': 'RIYADH', 'brand.subTop': 'WORLD', 'brand.sub': 'EXPO',
    'nav.about': 'About the World Expo', 'nav.participate': 'Participate', 'nav.news': 'News', 'nav.faq': 'FAQ',
    'nav.search': 'Search', 'nav.menu': 'Menu', 'nav.contact': 'Contact us', 'nav.switch': 'ع', 'nav.switchLabel': 'العربية',

    'hero.title': 'Riyadh brings the world together|with foresight for tomorrow',
    'hero.lead': 'From ideas to achievements, we build tomorrow. For six months Riyadh will host 197 countries and more than 42 million visits under the theme “Foresight for Tomorrow”.',
    'hero.join': 'Take part', 'hero.explore': 'Explore the Expo',
    'hero.countdown': 'Countdown to 1 October 2030', 'hero.years': 'Years', 'hero.months': 'Months', 'hero.days': 'Days',

    'about.eyebrow': 'About the Expo', 'about.title': 'A global platform for everyone shaping the future',
    'about.text': 'Expo 2030 Riyadh brings countries, innovators, institutions and volunteers together in one place to exchange ideas and build solutions for a better tomorrow for people and the planet.',

    'scrub.eyebrow': 'What is the World Expo',
    'scrub.text': 'Since 1851, the World Expo has unveiled inventions that changed the course of history, from the telegraph and telephone to the Eiffel Tower and the first computers. Today it asks one essential question: how do we prepare for tomorrow, together?',
    'scrub.highlight': 'World|Expo|tomorrow,|together?',

    'story.aria': 'The story of Expo', 'story.chapter': 'Chapter', 'story.rail': 'Story chapters', 'story.hint': 'Scroll to begin the story ↓',

    'themes.eyebrow': 'Explore the destination', 'themes.title': 'The world in one place.',
    'themes.text': 'A destination of cultures, innovations and experiences, spread across five districts, one for each theme of “Foresight for Tomorrow”. Hover over the map.',
    'themes.mapAlt': 'Map of the Expo 2030 Riyadh site and its five districts',
    'themes.count': 'Theme {n} of {total}', 'themes.mainLabel': 'Main theme', 'themes.mainTitle': 'Foresight for Tomorrow',
    'themes.mainText': 'Five themes shape the districts of the site: Technology, Humanity, Culture, Cooperation and Earth.',

    'part.eyebrow': 'Help shape tomorrow', 'part.title': 'Be part of a global event.',
    'part.text': 'Expo 2030 Riyadh is a platform for everyone: countries, innovators, organisations, volunteers and anyone who wants to build a better future.',
    'part.all': 'All opportunities',

    'news.eyebrow': 'Latest updates', 'news.title': 'The road to 2030, moment by moment.', 'news.all': 'All news',
    'news.filter.all': 'All', 'news.filter.international': 'International participation', 'news.filter.milestones': 'Countdown & milestones',
    'news.empty': 'There is no news in this category yet.',

    'faq.eyebrow': 'FAQ', 'faq.title': 'Everything you need to know',
    'faq.sub': 'Answers from the official Expo 2030 Riyadh FAQ (May 2026).',

    'nl.eyebrow': 'Newsletter', 'nl.title': 'The future starts here.',
    'nl.text': 'Follow our journey to Expo 2030 Riyadh. Get the latest updates and opportunities to take part as we get ready to welcome the world in 2030.',
    'nl.placeholder': 'Your email address', 'nl.subscribe': 'Subscribe', 'nl.sending': 'Sending…',
    'nl.consent': 'This is a demo form in an educational project. No email addresses are stored.', 'nl.error': 'Could not subscribe. Please try again.',

    'footer.tagline': 'Bringing the world together to shape tomorrow.', 'footer.location': 'Riyadh, Kingdom of Saudi Arabia',
    'footer.col1': 'Be part of it', 'footer.col1.links': 'Participation opportunities|Business partnerships|Supplier registration',
    'footer.col2': 'Discover Expo', 'footer.col2.links': 'About Expo 2030 Riyadh|News & updates|FAQ|Contact us',
    'footer.col3': 'Follow us', 'footer.col3.links': 'LinkedIn ↗|Instagram ↗|X ↗',
    'footer.bie': 'Bureau International des Expositions',
    'footer.bieText': 'The BIE is the intergovernmental organisation responsible for overseeing and regulating World Expos. It was established by the Paris Convention of 1928.',
    'footer.rights': 'An educational project for academic purposes only, not affiliated with Expo 2030 Riyadh or the BIE. Images and marks belong to their owners.', 'footer.terms': 'Terms & conditions', 'footer.privacy': 'Privacy policy',
    'credits.design': 'UI/UX Design', 'credits.designer': 'Linah Albugami',
    'credits.dev': 'Full-Stack Development', 'credits.developer': 'Ghala Alnemari',
  },
} as const;

export type I18nKey = keyof typeof DICT['ar'];

@Injectable({ providedIn: 'root' })
export class I18nService {
  private doc = inject(DOCUMENT);
  private static readonly STORAGE_KEY = 'expo-lang';

  readonly lang = signal<Lang>(this.initial());
  readonly dir = computed(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));
  /** "Forward" arrow: points left in Arabic, right in English. */
  readonly arrow = computed(() => (this.lang() === 'ar' ? '←' : '→'));

  constructor() {
    effect(() => {
      const lang = this.lang();
      const html = this.doc.documentElement;
      html.lang = lang;
      html.dir = this.dir();
      this.doc.title = DICT[lang]['site.title'];
      try { localStorage.setItem(I18nService.STORAGE_KEY, lang); } catch { /* storage unavailable */ }
    });
  }

  t(key: I18nKey, params?: Record<string, string | number>): string {
    let text: string = DICT[this.lang()][key];
    for (const [k, v] of Object.entries(params ?? {})) text = text.replace(`{${k}}`, String(v));
    return text;
  }

  /** For "a|b|c" entries. */
  list(key: I18nKey): string[] { return this.t(key).split('|'); }

  toggle() { this.lang.set(this.lang() === 'ar' ? 'en' : 'ar'); }

  private initial(): Lang {
    try {
      const fromUrl = new URLSearchParams(location.search).get('lang');
      if (fromUrl === 'en' || fromUrl === 'ar') return fromUrl;
      const saved = localStorage.getItem(I18nService.STORAGE_KEY);
      if (saved === 'en' || saved === 'ar') return saved;
    } catch { /* storage unavailable */ }
    return 'ar';
  }
}
