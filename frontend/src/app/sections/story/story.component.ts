import { Component, ElementRef, HostListener, ViewChild, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContentService } from '../../core/content.service';
import { I18nService } from '../../core/i18n.service';

/**
 * Pinned full-screen story: each chapter's photo opens up through a growing diamond
 * as the visitor scrolls, and the copy switches chapter by chapter.
 */
@Component({
  selector: 'app-story',
  standalone: true,
  templateUrl: './story.component.html',
  styleUrl: './story.component.scss',
})
export class StoryComponent {
  @ViewChild('sec', { static: true }) sec!: ElementRef<HTMLElement>;

  i18n = inject(I18nService);
  chapters = toSignal(inject(ContentService).story(), { initialValue: [] });
  /** Scroll position through the section, measured in chapters (0 … n-1). */
  pos = signal(0);
  active = computed(() => Math.min(this.chapters().length - 1, Math.max(0, Math.round(this.pos()))));
  current = computed(() => this.chapters()[this.active()]);

  private readonly transition = 0.45; // share of a chapter spent opening the next photo

  /** 0 → hidden, 1 → fully open, for the photo of chapter i. */
  reveal(i: number): number {
    if (i === 0) return 1;
    const t = (this.pos() - (i - this.transition)) / this.transition;
    return Math.min(1, Math.max(0, t));
  }

  clip(i: number): string {
    const r = this.reveal(i);
    if (r >= 1) return 'none';
    const R = (r * 101).toFixed(2);
    return `polygon(50% calc(50% - ${R}%), calc(50% + ${R}%) 50%, 50% calc(50% + ${R}%), calc(50% - ${R}%) 50%)`;
  }

  pad(n: number) { return (n + 1).toString().padStart(2, '0'); }

  go(i: number) {
    const el = this.sec.nativeElement;
    const travel = el.offsetHeight - window.innerHeight;
    const n = Math.max(1, this.chapters().length - 1);
    window.scrollTo({ top: el.offsetTop + (travel * i) / n, behavior: 'smooth' });
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onScroll() {
    const el = this.sec.nativeElement;
    const travel = el.offsetHeight - window.innerHeight;
    const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / travel));
    this.pos.set(p * Math.max(0, this.chapters().length - 1));
  }
}
