import { Component, Input, signal, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CatImage } from '../../../../core/models/cat-image.model';

@Component({
  selector: 'app-breed-carousel',
  standalone: true,
  imports: [MatIconModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (images.length > 0) {
      <div class="carousel" (touchstart)="onTouchStart($event)" (touchend)="onTouchEnd($event)">
        <button mat-icon-button (click)="prev()" [disabled]="currentIndex() === 0 || animating()" class="nav-btn">
          <mat-icon>chevron_left</mat-icon>
        </button>
        <div class="carousel-viewport">
          <img [src]="images[currentIndex()].url" alt="Cat image" [class]="animClass()" />
        </div>
        <button mat-icon-button (click)="next()" [disabled]="currentIndex() === images.length - 1 || animating()" class="nav-btn">
          <mat-icon>chevron_right</mat-icon>
        </button>
      </div>
      <div class="dots">
        @for (img of images; track img.id; let i = $index) {
          <button class="dot" [class.active]="i === currentIndex()" (click)="goTo(i)"></button>
        }
      </div>
      <span class="counter">{{ currentIndex() + 1 }} / {{ images.length }}</span>
    }
  `,
  styles: [`
    .carousel { display: flex; align-items: center; justify-content: center; gap: var(--space-3); margin: var(--space-4) 0; touch-action: pan-y; }
    .carousel-viewport { overflow: hidden; border-radius: var(--radius-xl); box-shadow: var(--shadow-md); }
    .carousel-viewport img {
      max-width: 100%; max-height: 22rem; border-radius: var(--radius-xl); object-fit: cover; display: block;
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .carousel-viewport img.exit-left { transform: translateX(-1.5rem); opacity: 0; }
    .carousel-viewport img.exit-right { transform: translateX(1.5rem); opacity: 0; }
    .carousel-viewport img.enter-pos { transition: none; opacity: 0; }
    .carousel-viewport img.enter-pos.from-right { transform: translateX(1.5rem); }
    .carousel-viewport img.enter-pos.from-left { transform: translateX(-1.5rem); }
    @media (prefers-reduced-motion: reduce) { .carousel-viewport img { transition: none; } }
    .nav-btn { color: var(--color-primary); }
    .dots { display: flex; justify-content: center; gap: 0.4rem; margin-top: var(--space-3); }
    .dot {
      width: 0.5rem; height: 0.5rem; border-radius: 50%; border: none;
      background: var(--color-fill); cursor: pointer; padding: 0;
      transition: background var(--transition-fast), transform var(--transition-fast);
    }
    .dot.active { background: var(--color-primary); transform: scale(1.4); }
    .dot:hover { background: rgba(0, 122, 255, 0.4); }
    .counter { display: block; text-align: center; margin-top: var(--space-1); font-size: 0.8rem; color: var(--color-label-tertiary); }
  `],
})
export class BreedCarouselComponent {
  @Input({ required: true }) images: CatImage[] = [];
  currentIndex = signal(0);
  animating = signal(false);
  animClass = signal('');
  private touchX = 0;

  navigate(target: number): void {
    if (target === this.currentIndex() || this.animating()) return;
    if (target < 0 || target >= this.images.length) return;
    const forward = target > this.currentIndex();
    this.animating.set(true);
    this.animClass.set(forward ? 'exit-left' : 'exit-right');
    setTimeout(() => {
      this.currentIndex.set(target);
      this.animClass.set(`enter-pos ${forward ? 'from-right' : 'from-left'}`);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        this.animClass.set('');
        setTimeout(() => this.animating.set(false), 300);
      }));
    }, 250);
  }

  prev(): void { this.navigate(this.currentIndex() - 1); }
  next(): void { this.navigate(this.currentIndex() + 1); }
  goTo(index: number): void { this.navigate(index); }
  onTouchStart(e: TouchEvent): void { this.touchX = e.touches[0].clientX; }
  onTouchEnd(e: TouchEvent): void {
    const dx = e.changedTouches[0].clientX - this.touchX;
    if (Math.abs(dx) > 50) dx > 0 ? this.prev() : this.next();
  }
  ngOnChanges(): void { this.currentIndex.set(0); this.animClass.set(''); this.animating.set(false); }
}
