import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ContentService } from '../../core/content.service';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './newsletter.component.html',
  styleUrl: './newsletter.component.scss',
})
export class NewsletterComponent {
  private content = inject(ContentService);
  i18n = inject(I18nService);
  email = '';
  sending = signal(false);
  result = signal<{ ok: boolean; message: string } | null>(null);

  submit() {
    if (this.sending()) return;
    this.sending.set(true);
    this.result.set(null);
    this.content.subscribe(this.email, this.i18n.lang()).subscribe({
      next: r => { this.result.set({ ok: true, message: r.message }); this.email = ''; this.sending.set(false); },
      error: (e: HttpErrorResponse) => {
        this.result.set({ ok: false, message: e.error?.message ?? this.i18n.t('nl.error') });
        this.sending.set(false);
      },
    });
  }
}
