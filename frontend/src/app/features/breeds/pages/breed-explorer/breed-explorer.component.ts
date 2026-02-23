import { Component, OnInit, signal, ViewChild, ElementRef } from '@angular/core';
import { BreedSelectorComponent } from '../../components/breed-selector/breed-selector.component';
import { BreedCarouselComponent } from '../../components/breed-carousel/breed-carousel.component';
import { BreedInfoCardComponent } from '../../components/breed-info-card/breed-info-card.component';
import { BreedTableComponent } from '../../components/breed-table/breed-table.component';
import { BreedService } from '../../services/breed.service';
import { ImageService } from '../../services/image.service';
import { Breed } from '../../../../core/models/breed.model';
import { CatImage } from '../../../../core/models/cat-image.model';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-breed-explorer',
  standalone: true,
  imports: [
    BreedSelectorComponent, BreedCarouselComponent,
    BreedInfoCardComponent, BreedTableComponent,
    MatIconModule, MatButtonModule, MatProgressSpinnerModule,
  ],
  template: `
    <div class="explorer-container">
      <div class="hero">
        <mat-icon class="hero-icon">pets</mat-icon>
        <h1>Explorador de Razas de Gatos</h1>
        <p>Descubre más de 60 razas, sus características y personalidad</p>
      </div>

      @if (loading()) {
        <div class="skeleton-grid">
          <div class="skeleton skeleton-selector"></div>
          <div class="skeleton skeleton-card"></div>
          <div class="skeleton skeleton-table"></div>
        </div>
      } @else if (error()) {
        <div class="error-state">
          <mat-icon class="error-icon">cloud_off</mat-icon>
          <p>No se pudieron cargar las razas</p>
          <button mat-stroked-button color="primary" (click)="loadBreeds()">
            <mat-icon>refresh</mat-icon> Reintentar
          </button>
        </div>
      } @else {
        <app-breed-selector [breeds]="breeds()" (breedSelected)="onBreedSelected($event)" />

        <div #carouselSection>
        @if (loadingImages()) {
          <div class="loading-images">
            <mat-spinner [diameter]="40" />
            <span>Cargando imágenes...</span>
          </div>
        } @else if (selectedBreed()) {
          <app-breed-carousel [images]="images()" />
          <app-breed-info-card [breed]="selectedBreed()" />
        } @else {
          <div class="placeholder">
            <mat-icon class="placeholder-icon">photo_library</mat-icon>
            <p>Selecciona una raza para ver sus imágenes y características</p>
          </div>
        }
        </div>

        <h2>Todas las Razas</h2>
        <app-breed-table [breeds]="breeds()" (breedClicked)="onBreedSelected($event)" />
      }
    </div>
  `,
  styles: [`
    .explorer-container { max-width: 60rem; margin: 0 auto; padding: var(--space-4); }
    .hero { text-align: center; padding: var(--space-6) var(--space-4); margin-bottom: var(--space-6); }
    .hero-icon { font-size: 3rem; width: 3rem; height: 3rem; color: var(--color-primary); }
    .hero h1 { color: var(--color-label); margin: var(--space-2) 0 var(--space-1); font-weight: 700; letter-spacing: -0.02em; }
    .hero p { color: var(--color-label-secondary); font-size: 1.1rem; margin: 0; }
    h2 { color: var(--color-label); margin-top: var(--space-8); font-weight: 700; letter-spacing: -0.02em; }
    .placeholder {
      text-align: center;
      padding: var(--space-10) var(--space-4);
      color: var(--color-label-tertiary);
      border: 2px dashed var(--color-separator);
      border-radius: var(--radius-lg);
      margin: var(--space-4) 0;
      transition: border-color var(--transition-fast);
    }
    .placeholder:hover { border-color: var(--color-fill); }
    .placeholder-icon { font-size: 3rem; width: 3rem; height: 3rem; color: var(--color-label-tertiary); }
    .placeholder p { margin-top: var(--space-2); font-size: 1rem; }
    .loading-images {
      display: flex; align-items: center; justify-content: center;
      gap: var(--space-4); padding: var(--space-8);
      color: var(--color-label-secondary);
    }
    .skeleton-grid { display: flex; flex-direction: column; gap: var(--space-4); }
    .skeleton {
      background: linear-gradient(90deg, var(--color-bg-grouped) 25%, var(--color-fill-tertiary) 50%, var(--color-bg-grouped) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: var(--radius-sm);
    }
    .skeleton-selector { height: 3.5rem; }
    .skeleton-card { height: 8rem; }
    .skeleton-table { height: 15rem; }
    @keyframes shimmer { to { background-position: -200% 0; } }
    .error-state {
      text-align: center; padding: var(--space-12) var(--space-4);
      color: var(--color-label-secondary);
    }
    .error-icon { font-size: 3rem; width: 3rem; height: 3rem; color: var(--color-label-tertiary); }
    .error-state p { margin: var(--space-2) 0 var(--space-4); }
  `],
})
export class BreedExplorerComponent implements OnInit {
  @ViewChild('carouselSection') carouselSection!: ElementRef;
  breeds = signal<Breed[]>([]);
  selectedBreed = signal<Breed | null>(null);
  images = signal<CatImage[]>([]);
  loading = signal(true);
  loadingImages = signal(false);
  error = signal(false);

  constructor(private breedService: BreedService, private imageService: ImageService) {}

  ngOnInit(): void { this.loadBreeds(); }

  loadBreeds(): void {
    this.loading.set(true);
    this.error.set(false);
    this.breedService.getBreeds().subscribe({
      next: (breeds) => { this.breeds.set(breeds); this.loading.set(false); },
      error: () => { this.loading.set(false); this.error.set(true); },
    });
  }

  onBreedSelected(breedId: string): void {
    const breed = this.breeds().find((b) => b.id === breedId);
    this.selectedBreed.set(breed || null);
    this.loadingImages.set(true);
    this.imageService.getImagesByBreedId(breedId).subscribe({
      next: (imgs) => {
        this.images.set(imgs);
        this.loadingImages.set(false);
        setTimeout(() => this.carouselSection?.nativeElement?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      },
      error: () => this.loadingImages.set(false),
    });
  }
}
