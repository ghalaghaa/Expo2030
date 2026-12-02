import { Component, ElementRef, HostListener, ViewChild, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';

/**
 * "What is the World Expo" — a pinned section whose sentence lights up word by word
 * while the photo inside the X mark drifts with the scroll.
 */
@Component({
  selector: 'app-scrub',
  standalone: true,
  templateUrl: './scrub.component.html',
  styleUrl: './scrub.component.scss',
})
export class ScrubComponent {
  @ViewChild('sec', { static: true }) sec!: ElementRef<HTMLElement>;

  i18n = inject(I18nService);

  /** The sentence, word by word, with the words to show in green. */
  words = computed(() => {
    const highlighted = new Set(this.i18n.list('scrub.highlight'));
    return this.i18n.t('scrub.text').split(' ').map(text => ({ text, hl: highlighted.has(text) }));
  });

  lit = signal(0);
  progress = signal(0);

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onScroll() {
    const el = this.sec.nativeElement;
    const r = el.getBoundingClientRect();
    const travel = el.offsetHeight - window.innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / (travel * 0.85)));
    this.progress.set(p);
    this.lit.set(Math.round(p * this.words().length));
  }
}
