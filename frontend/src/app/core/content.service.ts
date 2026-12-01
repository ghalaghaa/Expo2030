import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EventInfo, FaqItem, NewsArticle, ParticipationOption, Stat, StoryChapter, Theme } from './models';

/** Talks to the Spring Boot API (proxied from /api in development). */
@Injectable({ providedIn: 'root' })
export class ContentService {
  private http = inject(HttpClient);

  event(): Observable<EventInfo> { return this.http.get<EventInfo>('/api/event'); }
  stats(): Observable<Stat[]> { return this.http.get<Stat[]>('/api/stats'); }
  themes(): Observable<Theme[]> { return this.http.get<Theme[]>('/api/themes'); }
  participation(): Observable<ParticipationOption[]> { return this.http.get<ParticipationOption[]>('/api/participation'); }

  story(): Observable<StoryChapter[]> { return this.http.get<StoryChapter[]>('/api/story'); }
  faq(): Observable<FaqItem[]> { return this.http.get<FaqItem[]>('/api/faq'); }

  news(category = 'all'): Observable<NewsArticle[]> {
    return this.http.get<NewsArticle[]>('/api/news', { params: new HttpParams().set('category', category) });
  }

  subscribe(email: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>('/api/newsletter', { email });
  }
}
