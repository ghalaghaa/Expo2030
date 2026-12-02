import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  i18n = inject(I18nService);
  /** True while the page is still over the dark hero image. */
  overHero = signal(true);
  menuOpen = signal(false);

  links = computed(() => {
    const t = this.i18n.t.bind(this.i18n);
    this.i18n.lang(); // re-evaluate on language change
    return [
      { label: t('nav.about'), href: '#about' },
      { label: t('nav.participate'), href: '#participate' },
      { label: t('nav.news'), href: '#news' },
      { label: t('nav.faq'), href: '#faq' },
    ];
  });

  @HostListener('window:scroll')
  onScroll() {
    this.overHero.set(window.scrollY < window.innerHeight - 120);
  }
}
