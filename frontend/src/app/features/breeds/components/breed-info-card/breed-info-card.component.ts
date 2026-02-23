import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Breed } from '../../../../core/models/breed.model';

@Component({
  selector: 'app-breed-info-card',
  standalone: true,
  imports: [MatCardModule, MatChipsModule, MatProgressBarModule, MatButtonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (breed) {
      <mat-card class="info-card">
        <mat-card-header>
          <mat-card-title>{{ breed.name }}</mat-card-title>
          <mat-card-subtitle>{{ breed.origin }} — {{ breed.life_span }} años</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p class="description">{{ breed.description }}</p>
          <div class="chips">
            @for (temp of temperaments; track temp) {
              <mat-chip>{{ temp }}</mat-chip>
            }
          </div>
          <div class="stats">
            @for (stat of stats; track stat.label) {
              <div class="stat-item">
                <div class="stat-header">
                  <span class="stat-label">{{ stat.label }}</span>
                  <span class="stat-value">{{ stat.value }}/5</span>
                </div>
                <mat-progress-bar mode="determinate" [value]="stat.value * 20" />
              </div>
            }
          </div>
          <div class="footer">
            <span class="weight">Peso: {{ breed.weight.metric }} kg</span>
            @if (breed.wikipedia_url) {
              <a mat-stroked-button [href]="breed.wikipedia_url" target="_blank" rel="noopener" class="wiki-link">
                <mat-icon>open_in_new</mat-icon> Wikipedia
              </a>
            }
          </div>
        </mat-card-content>
      </mat-card>
    }
  `,
  styles: [`
    .info-card { margin: var(--space-4) 0; }
    .description { color: var(--color-label-secondary); line-height: 1.6; }
    .chips { display: flex; flex-wrap: wrap; gap: var(--space-1); margin: var(--space-3) 0; }
    .stats {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
      gap: var(--space-4); margin-top: var(--space-4);
    }
    .stat-item { display: flex; flex-direction: column; gap: var(--space-1); }
    .stat-header { display: flex; justify-content: space-between; font-size: 0.8rem; }
    .stat-label { color: var(--color-label-secondary); font-weight: 500; }
    .stat-value { color: var(--color-primary); font-weight: 600; }
    mat-progress-bar { border-radius: var(--radius-sm); }
    .footer {
      display: flex; align-items: center; justify-content: space-between;
      margin-top: var(--space-4); flex-wrap: wrap; gap: var(--space-2);
    }
    .weight { font-weight: 500; color: var(--color-label); }
    .wiki-link { text-decoration: none; font-size: 0.875rem; }
  `],
})
export class BreedInfoCardComponent {
  @Input() breed: Breed | null = null;

  get temperaments(): string[] { return this.breed?.temperament.split(', ') || []; }

  get stats() {
    if (!this.breed) return [];
    return [
      { label: 'Adaptabilidad', value: this.breed.adaptability },
      { label: 'Cariño', value: this.breed.affection_level },
      { label: 'Energía', value: this.breed.energy_level },
      { label: 'Inteligencia', value: this.breed.intelligence },
    ];
  }
}
