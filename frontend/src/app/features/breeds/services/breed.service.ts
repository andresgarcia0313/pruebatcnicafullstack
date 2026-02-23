import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Breed } from '../../../core/models/breed.model';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BreedService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getBreeds(): Observable<Breed[]> {
    return this.http.get<Breed[]>(`${this.apiUrl}/breeds`);
  }

  getBreedById(breedId: string): Observable<Breed> {
    return this.http.get<Breed>(`${this.apiUrl}/breeds/${breedId}`);
  }

  searchBreeds(query: string): Observable<Breed[]> {
    return this.http.get<Breed[]>(`${this.apiUrl}/breeds/search`, {
      params: { q: query },
    });
  }
}
