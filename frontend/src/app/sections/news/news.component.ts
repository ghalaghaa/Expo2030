import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ContentService } from '../../core/content.service';
import { NewsArticle } from '../../core/models';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [DatePipe, RevealDirective],
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss',
})
export class NewsComponent {
  private content = inject(ContentService);

  filters = [
    { key: 'all', label: 'الكل' },
    { key: 'international', label: 'المشاركات الدولية' },
    { key: 'milestones', label: 'العدّ التنازلي والمحطات الرئيسية' },
  ];
  filter = signal('all');
  articles = signal<NewsArticle[]>([]);
  hovered = signal(0);

  constructor() { this.load('all'); }

  load(key: string) {
    this.filter.set(key);
    this.hovered.set(0);
    this.content.news(key).subscribe(a => this.articles.set(a));
  }
}
