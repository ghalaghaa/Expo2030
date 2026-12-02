import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { toObservable } from '@angular/core/rxjs-interop';
import { Observable, switchMap } from 'rxjs';
import { EventInfo, FaqItem, NewsArticle, ParticipationOption, Stat, StoryChapter, Theme } from './models';
import { I18nService, Lang } from './i18n.service';

/** Talks to the Spring Boot API (proxied from /api in development). */
@Injectable({ providedIn: 'root' })
export class ContentService {
  private http = inject(HttpClient);
  private lang$ = toObservable(inject(I18nService).lang);

  /** Re-fetches whenever the language changes. */
  private localized<T>(path: string, extra: Record<string, string> = {}): Observable<T> {
    return this.lang$.pipe(switchMap(lang => this.get<T>(path, lang, extra)));
  }

  private get<T>(path: string, lang: Lang, extra: Record<string, string> = {}): Observable<T> {
    return this.http.get<T>(`/api/${path}`, { params: new HttpParams({ fromObject: { lang, ...extra } }) });
  }

  event(): Observable<EventInfo> { return this.http.get<EventInfo>('/api/event'); }
  stats(): Observable<Stat[]> { return this.localized('stats'); }
  themes(): Observable<Theme[]> { return this.localized('themes'); }
  participation(): Observable<ParticipationOption[]> { return this.localized('participation'); }
  story(): Observable<StoryChapter[]> { return this.localized('story'); }
  faq(): Observable<FaqItem[]> { return this.localized('faq'); }

  news(category: string, lang: Lang): Observable<NewsArticle[]> {
    return this.get('news', lang, { category });
  }

  subscribe(email: string, lang: Lang): Observable<{ message: string }> {
    return this.http.post<{ message: string }>('/api/newsletter', { email }, { params: { lang } });
  }
}
