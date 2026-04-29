import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  PLATFORM_ID,
} from '@angular/core';

import { Card } from '../../components/card/card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [Card, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private readonly platformId = inject(PLATFORM_ID);
  protected heroParallaxOffset = 0;
  private readonly maxParallaxOffset = 120;
  private readonly scrollFactor = 0.18;

  constructor() {
    this.updateHeroParallaxOffset();
  }

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    this.updateHeroParallaxOffset();
  }

  @HostListener('window:resize')
  protected onWindowResize(): void {
    this.updateHeroParallaxOffset();
  }

  private updateHeroParallaxOffset(): void {
    if (!isPlatformBrowser(this.platformId) || this.prefersReducedMotion()) {
      this.heroParallaxOffset = 0;
      return;
    }

    this.heroParallaxOffset = Math.min(window.scrollY * this.scrollFactor, this.maxParallaxOffset);
  }

  private prefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
