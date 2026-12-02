import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContentService } from '../../core/content.service';
import { RevealDirective } from '../../core/reveal.directive';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-participate',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './participate.component.html',
  styleUrl: './participate.component.scss',
})
export class ParticipateComponent {
  i18n = inject(I18nService);
  options = toSignal(inject(ContentService).participation(), { initialValue: [] });
  pad(n: number) { return (n + 1).toString().padStart(2, '0'); }
}
