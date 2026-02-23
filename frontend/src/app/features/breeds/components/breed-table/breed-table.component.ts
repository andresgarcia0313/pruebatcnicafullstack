import { Component, Input, Output, EventEmitter, ViewChild, AfterViewInit, ChangeDetectionStrategy, OnChanges } from '@angular/core';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { Breed } from '../../../../core/models/breed.model';

@Component({
  selector: 'app-breed-table',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="table-container">
      <table mat-table [dataSource]="dataSource">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>Nombre</th>
          <td mat-cell *matCellDef="let breed">{{ breed.name }}</td>
        </ng-container>
        <ng-container matColumnDef="origin">
          <th mat-header-cell *matHeaderCellDef>Origen</th>
          <td mat-cell *matCellDef="let breed">{{ breed.origin }}</td>
        </ng-container>
        <ng-container matColumnDef="temperament">
          <th mat-header-cell *matHeaderCellDef>Temperamento</th>
          <td mat-cell *matCellDef="let breed">{{ breed.temperament }}</td>
        </ng-container>
        <ng-container matColumnDef="life_span">
          <th mat-header-cell *matHeaderCellDef>Esperanza de vida</th>
          <td mat-cell *matCellDef="let breed">{{ breed.life_span }}</td>
        </ng-container>
        <ng-container matColumnDef="weight">
          <th mat-header-cell *matHeaderCellDef>Peso (kg)</th>
          <td mat-cell *matCellDef="let breed">{{ breed.weight.metric }}</td>
        </ng-container>
        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"
          [class.clickable]="breedClicked.observed"
          (click)="breedClicked.emit(row.id)"></tr>
      </table>
      <mat-paginator [pageSizeOptions]="[5, 10, 25]" [pageSize]="10" showFirstLastButtons />
    </div>
  `,
  styles: [`
    .table-container {
      overflow-x: auto;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-sm);
      background: var(--color-bg-primary);
    }
    table { width: 100%; }
    tr.clickable { cursor: pointer; }
    tr.clickable:active { transform: scale(0.995); }
    @media (max-width: 735px) {
      .mat-column-temperament, .mat-column-weight { display: none; }
    }
  `],
})
export class BreedTableComponent implements AfterViewInit, OnChanges {
  @Input({ required: true }) breeds: Breed[] = [];
  @Output() breedClicked = new EventEmitter<string>();
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  dataSource = new MatTableDataSource<Breed>();
  displayedColumns = ['name', 'origin', 'temperament', 'life_span', 'weight'];

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  ngOnChanges(): void {
    this.dataSource.data = this.breeds;
  }
}
