import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { ContentService } from '../../core/content.service';
import { I18nService } from '../../core/i18n.service';

interface Countdown { years: number; months: number; days: number; }

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnInit, OnDestroy {
  private content = inject(ContentService);
  private target = new Date(2030, 9, 1); // fallback until the API answers
  private timer?: ReturnType<typeof setInterval>;

  i18n = inject(I18nService);
  /** Title lines, each split into words for the staggered entrance. */
  titleLines = computed(() => this.i18n.list('hero.title').map(line => line.split(' ')));
  countdown = signal<Countdown>(this.compute());

  ngOnInit() {
    this.content.event().subscribe(e => {
      const [y, m, d] = e.openingDate.split('-').map(Number);
      this.target = new Date(y, m - 1, d);
      this.countdown.set(this.compute());
    });
    this.timer = setInterval(() => this.countdown.set(this.compute()), 60_000);
  }

  ngOnDestroy() { clearInterval(this.timer); }

  pad(n: number) { return n.toString().padStart(2, '0'); }

  /** Calendar difference (years / months / days) between today and the opening day. */
  private compute(): Countdown {
    const now = new Date();
    let years = this.target.getFullYear() - now.getFullYear();
    let months = this.target.getMonth() - now.getMonth();
    let days = this.target.getDate() - now.getDate();
    if (days < 0) {
      months--;
      days += new Date(this.target.getFullYear(), this.target.getMonth(), 0).getDate();
    }
    if (months < 0) { years--; months += 12; }
    if (years < 0) return { years: 0, months: 0, days: 0 };
    return { years, months, days };
  }
}
