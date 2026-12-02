import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContentService } from '../../core/content.service';
import { RevealDirective } from '../../core/reveal.directive';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class FaqComponent {
  i18n = inject(I18nService);
  items = toSignal(inject(ContentService).faq(), { initialValue: [] });
  open = signal(0);
  toggle(i: number) { this.open.set(this.open() === i ? -1 : i); }
}
