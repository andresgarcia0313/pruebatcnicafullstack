import { Component, Input, signal, computed, ChangeDetectionStrategy } from '@angular/core';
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
      <div class="carousel">
        <button mat-icon-button (click)="prev()" [disabled]="currentIndex() === 0" class="nav-btn">
          <mat-icon>chevron_left</mat-icon>
        </button>
        <div class="viewport" (touchstart)="onTouchStart($event)"
             (touchmove)="onTouchMove($event)" (touchend)="onTouchEnd()">
          <div class="track" [class.dragging]="dragging()" [style.transform]="trackTransform()">
            @for (img of images; track img.id) {
              <img [src]="img.url" alt="Cat image" class="slide" draggable="false" />
            }
          </div>
        </div>
        <button mat-icon-button (click)="next()" [disabled]="currentIndex() === images.length - 1" class="nav-btn">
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
    .carousel { display: flex; align-items: center; justify-content: center; gap: var(--space-3); margin: var(--space-4) 0; }
    .viewport {
      overflow: hidden; border-radius: var(--radius-xl); box-shadow: var(--shadow-md);
      flex: 1; min-width: 0; touch-action: pan-y; cursor: grab;
    }
    .viewport:active { cursor: grabbing; }
    .track { display: flex; transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94); will-change: transform; }
    .track.dragging { transition: none; }
    .slide { min-width: 100%; height: 22rem; object-fit: cover; flex-shrink: 0; user-select: none; pointer-events: none; }
    @media (max-width: 640px) { .slide { height: 15rem; } }
    @media (prefers-reduced-motion: reduce) { .track { transition-duration: 0.01ms; } }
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
  dragging = signal(false);
  private dragPx = signal(0);
  private touchX = 0;

  trackTransform = computed(() => {
    const base = this.currentIndex() * 100;
    return `translateX(calc(-${base}% + ${this.dragPx()}px))`;
  });

  prev(): void { this.currentIndex.update(i => Math.max(0, i - 1)); }
  next(): void { this.currentIndex.update(i => Math.min(this.images.length - 1, i + 1)); }
  goTo(index: number): void { this.currentIndex.set(index); }

  onTouchStart(e: TouchEvent): void {
    this.touchX = e.touches[0].clientX;
    this.dragging.set(true);
  }
  onTouchMove(e: TouchEvent): void {
    if (this.dragging()) this.dragPx.set(e.touches[0].clientX - this.touchX);
  }
  onTouchEnd(): void {
    const dx = this.dragPx();
    this.dragPx.set(0);
    this.dragging.set(false);
    if (dx > 50) this.prev();
    else if (dx < -50) this.next();
  }
  ngOnChanges(): void { this.currentIndex.set(0); this.dragPx.set(0); this.dragging.set(false); }
}
