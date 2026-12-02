import { Component, computed, effect, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ContentService } from '../../core/content.service';
import { NewsArticle } from '../../core/models';
import { RevealDirective } from '../../core/reveal.directive';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [DatePipe, RevealDirective],
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss',
})
export class NewsComponent {
  private content = inject(ContentService);

  i18n = inject(I18nService);

  filters = computed(() => {
    this.i18n.lang();
    return (['all', 'international', 'milestones'] as const).map(key => ({
      key, label: this.i18n.t(`news.filter.${key}`),
    }));
  });
  filter = signal('all');
  articles = signal<NewsArticle[]>([]);
  hovered = signal(0);

  constructor() {
    // Reload the list (in the right language) whenever the language changes.
    effect(() => this.fetch(this.filter(), this.i18n.lang()));
  }

  load(key: string) {
    this.hovered.set(0);
    this.filter.set(key);
  }

  private fetch(key: string, lang: 'ar' | 'en') {
    this.content.news(key, lang).subscribe(a => this.articles.set(a));
  }
}
