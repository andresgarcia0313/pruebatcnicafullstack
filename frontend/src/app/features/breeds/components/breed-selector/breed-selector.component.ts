import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { Breed } from '../../../../core/models/breed.model';

@Component({
  selector: 'app-breed-selector',
  standalone: true,
  imports: [MatFormFieldModule, MatSelectModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-form-field appearance="outline" class="breed-select">
      <mat-label>Seleccionar raza</mat-label>
      <mat-select (selectionChange)="breedSelected.emit($event.value)">
        @for (breed of breeds; track breed.id) {
          <mat-option [value]="breed.id">{{ breed.name }}</mat-option>
        }
      </mat-select>
    </mat-form-field>
  `,
  styles: [`.breed-select { width: 100%; }`],
})
export class BreedSelectorComponent {
  @Input({ required: true }) breeds: Breed[] = [];
  @Output() breedSelected = new EventEmitter<string>();
}
