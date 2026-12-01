import { Component } from '@angular/core';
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
  `,
})
export class AppComponent {}
