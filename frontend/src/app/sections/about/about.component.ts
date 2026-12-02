import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContentService } from '../../core/content.service';
import { RevealDirective } from '../../core/reveal.directive';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  i18n = inject(I18nService);
  stats = toSignal(inject(ContentService).stats(), { initialValue: [] });
}
