import { Component, ElementRef, HostListener, ViewChild, signal } from '@angular/core';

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

  private highlighted = new Set(['إكسبو', 'الدولي', 'للغد', 'معاً؟']);
  words = ('منذ عام 1851، كشف إكسبو الدولي عن اختراعات غيّرت مسار التاريخ، من التلغراف والهاتف ' +
    'إلى برج إيفل وأجهزة الكمبيوتر الأولى. واليوم يطرح سؤالاً جوهرياً واحداً: كيف نستعد للغد معاً؟')
    .split(' ').map(text => ({ text, hl: this.highlighted.has(text) }));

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
    this.lit.set(Math.round(p * this.words.length));
  }
}
