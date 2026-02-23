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
      <div class="carousel">
        <button mat-icon-button (click)="prev()" [disabled]="currentIndex() === 0" class="nav-btn">
          <mat-icon>chevron_left</mat-icon>
        </button>
        <div class="carousel-image">
          <img [src]="images[currentIndex()].url" alt="Cat image" />
        </div>
        <button mat-icon-button (click)="nextImg()"
          [disabled]="currentIndex() === images.length - 1" class="nav-btn">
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
    .carousel-image {
      overflow: hidden;
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-md);
    }
    .carousel-image img {
      max-width: 100%;
      max-height: 22rem;
      border-radius: var(--radius-xl);
      object-fit: cover;
      transition: opacity var(--transition-normal);
    }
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

  prev(): void { this.currentIndex.update((i) => Math.max(0, i - 1)); }
  nextImg(): void { this.currentIndex.update((i) => Math.min(this.images.length - 1, i + 1)); }
  goTo(index: number): void { this.currentIndex.set(index); }
  ngOnChanges(): void { this.currentIndex.set(0); }
}
