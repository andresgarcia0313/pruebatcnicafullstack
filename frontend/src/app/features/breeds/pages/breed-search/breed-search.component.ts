import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BreedTableComponent } from '../../components/breed-table/breed-table.component';
import { BreedService } from '../../services/breed.service';
import { Breed } from '../../../../core/models/breed.model';

@Component({
  selector: 'app-breed-search',
  standalone: true,
  imports: [
    FormsModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, BreedTableComponent,
  ],
  template: `
    <div class="search-container">
      <h1><mat-icon class="title-icon">search</mat-icon> Buscar Razas</h1>
      <div class="search-bar">
        <mat-form-field appearance="outline">
          <mat-label>Buscar raza...</mat-label>
          <input matInput [(ngModel)]="searchQuery" (keyup.enter)="search()" />
          <mat-icon matPrefix>search</mat-icon>
          @if (searchQuery) {
            <button mat-icon-button matSuffix (click)="clearSearch()">
              <mat-icon>close</mat-icon>
            </button>
          }
        </mat-form-field>
        <button mat-raised-button color="primary" (click)="search()">Buscar</button>
      </div>

      @if (loading()) {
        <div class="skeleton-grid">
          <div class="skeleton skeleton-table"></div>
        </div>
      } @else if (error()) {
        <div class="error-state">
          <mat-icon class="error-icon">cloud_off</mat-icon>
          <p>No se pudieron cargar las razas</p>
          <button mat-stroked-button color="primary" (click)="retry()">
            <mat-icon>refresh</mat-icon> Reintentar
          </button>
        </div>
      } @else {
        @if (searched() && filteredBreeds().length === 0) {
          <div class="no-results">
            <mat-icon class="no-results-icon">search_off</mat-icon>
            <p>No se encontraron resultados para "{{ lastQuery() }}"</p>
          </div>
        }
        <app-breed-table [breeds]="filteredBreeds()" />
      }
    </div>
  `,
  styles: [`
    .search-container { max-width: 60rem; margin: 0 auto; padding: var(--space-4); }
    h1 { color: var(--color-label); display: flex; align-items: center; gap: var(--space-2); font-weight: 700; letter-spacing: -0.02em; }
    .title-icon { font-size: 2rem; width: 2rem; height: 2rem; color: var(--color-primary); }
    .search-bar { display: flex; gap: var(--space-4); align-items: flex-start; margin-bottom: var(--space-4); }
    .search-bar mat-form-field { flex: 1; }
    .search-bar button { margin-top: var(--space-1); height: 3.5rem; }
    .no-results { text-align: center; padding: var(--space-8); color: var(--color-label-tertiary); }
    .no-results-icon { font-size: 3rem; width: 3rem; height: 3rem; color: var(--color-label-tertiary); }
    .no-results p { font-style: italic; margin-top: var(--space-2); }
    .skeleton-grid { display: flex; flex-direction: column; gap: var(--space-4); }
    .skeleton {
      background: linear-gradient(90deg, var(--color-bg-grouped) 25%, var(--color-fill-tertiary) 50%, var(--color-bg-grouped) 75%);
      background-size: 200% 100%; animation: shimmer 1.5s infinite; border-radius: var(--radius-sm);
    }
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
export class BreedSearchComponent implements OnInit {
  searchQuery = '';
  allBreeds = signal<Breed[]>([]);
  filteredBreeds = signal<Breed[]>([]);
  loading = signal(true);
  error = signal(false);
  searched = signal(false);
  lastQuery = signal('');

  constructor(private breedService: BreedService) {}

  ngOnInit(): void { this.loadBreeds(); }

  loadBreeds(): void {
    this.loading.set(true);
    this.error.set(false);
    this.breedService.getBreeds().subscribe({
      next: (breeds) => {
        this.allBreeds.set(breeds);
        this.filteredBreeds.set(breeds);
        this.loading.set(false);
      },
      error: () => { this.loading.set(false); this.error.set(true); },
    });
  }

  search(): void {
    const q = this.searchQuery.trim();
    this.lastQuery.set(q);
    this.searched.set(true);
    if (!q) { this.filteredBreeds.set(this.allBreeds()); return; }
    this.loading.set(true);
    this.breedService.searchBreeds(q).subscribe({
      next: (breeds) => { this.filteredBreeds.set(breeds); this.loading.set(false); },
      error: () => { this.filteredBreeds.set([]); this.loading.set(false); },
    });
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.searched.set(false);
    this.filteredBreeds.set(this.allBreeds());
  }

  retry(): void { this.loadBreeds(); }
}
