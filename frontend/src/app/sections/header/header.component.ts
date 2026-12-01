import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  /** True while the page is still over the dark hero image. */
  overHero = signal(true);
  menuOpen = signal(false);

  links = [
    { label: 'عن المعرض الدولي', href: '#about' },
    { label: 'شارك معنا', href: '#participate' },
    { label: 'الأخبار', href: '#news' },
    { label: 'الأسئلة الشائعة', href: '#faq' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.overHero.set(window.scrollY < window.innerHeight - 120);
  }
}
