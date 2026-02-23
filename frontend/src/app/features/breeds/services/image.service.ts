import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CatImage } from '../../../core/models/cat-image.model';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ImageService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getImagesByBreedId(breedId: string, limit = 10): Observable<CatImage[]> {
    return this.http.get<CatImage[]>(`${this.apiUrl}/imagesbybreedid`, {
      params: { breed_id: breedId, limit: limit.toString() },
    });
  }
}
