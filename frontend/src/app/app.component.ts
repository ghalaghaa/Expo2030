import { Component, inject } from '@angular/core';
import { I18nService } from './core/i18n.service';
import { HeaderComponent } from './sections/header/header.component';
import { HeroComponent } from './sections/hero/hero.component';
import { AboutComponent } from './sections/about/about.component';
import { ScrubComponent } from './sections/scrub/scrub.component';
import { StoryComponent } from './sections/story/story.component';
import { ThemesComponent } from './sections/themes/themes.component';
import { ParticipateComponent } from './sections/participate/participate.component';
import { NewsComponent } from './sections/news/news.component';
import { FaqComponent } from './sections/faq/faq.component';
import { NewsletterComponent } from './sections/newsletter/newsletter.component';
import { FooterComponent } from './sections/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent, HeroComponent, AboutComponent, ScrubComponent, StoryComponent, ThemesComponent,
    ParticipateComponent, NewsComponent, FaqComponent, NewsletterComponent, FooterComponent,
  ],
  template: `
    <app-header />
    <main>
      <app-hero />
      <app-about />
      <app-scrub />
      <app-story />
      <app-themes />
      <app-participate />
      <app-news />
      <app-faq />
      <app-newsletter />
    </main>
    <app-footer />
    <aside class="edu-badge" role="note">
      <span class="dot" aria-hidden="true"></span>
      {{ i18n.t('edu.badge') }}
      <a href="https://www.expo2030riyadh.sa" target="_blank" rel="noopener">{{ i18n.t('edu.official') }} ↗</a>
    </aside>
  `,
  styles: [`
    .edu-badge {
      position: fixed; z-index: 60; bottom: 16px; inset-inline-start: 16px;
      display: flex; align-items: center; gap: 8px; max-width: calc(100% - 32px);
      padding: 8px 14px; border-radius: 999px; font-size: 12px; line-height: 1.4;
      background: rgba(16, 36, 28, .88); color: #fff; backdrop-filter: blur(8px);
      box-shadow: 0 6px 20px rgba(0,0,0,.2);
    }
    .dot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: #E3B23C; }
    a { color: #8fdcc0; text-decoration: underline; white-space: nowrap; }
  `],
})
export class AppComponent {
  i18n = inject(I18nService);
}
