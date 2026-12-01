import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ContentService } from '../../core/content.service';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './newsletter.component.html',
  styleUrl: './newsletter.component.scss',
})
export class NewsletterComponent {
  private content = inject(ContentService);
  email = '';
  sending = signal(false);
  result = signal<{ ok: boolean; message: string } | null>(null);

  submit() {
    if (this.sending()) return;
    this.sending.set(true);
    this.result.set(null);
    this.content.subscribe(this.email).subscribe({
      next: r => { this.result.set({ ok: true, message: r.message }); this.email = ''; this.sending.set(false); },
      error: (e: HttpErrorResponse) => {
        this.result.set({ ok: false, message: e.error?.message ?? 'تعذّر الاشتراك، حاول مرة أخرى.' });
        this.sending.set(false);
      },
    });
  }
}
