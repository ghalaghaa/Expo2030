import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

/** Adds the `in` class once the element scrolls into view (see .reveal in styles.scss). */
@Directive({ selector: '[appReveal]', standalone: true, host: { class: 'reveal' } })
export class RevealDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  ngOnInit() {
    this.observer = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          this.observer?.unobserve(e.target);
        }
      }
    }, { threshold: 0.15 });
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy() { this.observer?.disconnect(); }
}
