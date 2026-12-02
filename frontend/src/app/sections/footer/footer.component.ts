import { Component, computed, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  i18n = inject(I18nService);
  year = new Date().getFullYear();

  /** Project credits shown at the very bottom of the page. */
  readonly linkedin = {
    designer: 'https://www.linkedin.com/in/linah-a-132ab72a4',
    developer: 'https://www.linkedin.com/in/ghala-alnemari-5984b626a',
  };

  columns = computed(() => {
    this.i18n.lang();
    return (['footer.col1', 'footer.col2', 'footer.col3'] as const).map(key => ({
      title: this.i18n.t(key),
      links: this.i18n.list(`${key}.links`),
    }));
  });
}
