import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContentService } from '../../core/content.service';
import { RevealDirective } from '../../core/reveal.directive';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-themes',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './themes.component.html',
  styleUrl: './themes.component.scss',
})
export class ThemesComponent {
  i18n = inject(I18nService);
  themes = toSignal(inject(ContentService).themes(), { initialValue: [] });
  /** -1 shows the overall theme card ("رؤية للمستقبل"). */
  active = signal(-1);
  current = computed(() => this.themes()[this.active()]);

  /**
   * Centre of each district's marker on map.jpg, in % of the image,
   * in the API's theme order: التقنيات، الإنسانية، الثقافة، التعاون، الأرض.
   */
  pins = [
    { x: 82, y: 46 }, { x: 53.5, y: 28 }, { x: 77, y: 28 }, { x: 56, y: 70 }, { x: 35, y: 43 },
  ];

  spotlight = computed(() => {
    const p = this.pins[this.active()];
    if (!p) return 'transparent';
    return `radial-gradient(circle at ${p.x}% ${p.y}%, transparent 0, transparent 9%, rgba(4,12,9,.62) 22%)`;
  });

  toggle(i: number) { this.active.set(this.active() === i ? -1 : i); }
}
