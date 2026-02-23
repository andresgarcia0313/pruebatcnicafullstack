import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { BreedService } from './breed.service';

describe('BreedService', () => {
  let service: BreedService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(BreedService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should fetch all breeds', () => {
    const mockBreeds = [{ id: 'abys', name: 'Abyssinian' }];

    service.getBreeds().subscribe((breeds) => {
      expect(breeds.length).toBe(1);
      expect(breeds[0].name).toBe('Abyssinian');
    });

    const req = httpMock.expectOne((r) => r.url.includes('/breeds'));
    expect(req.request.method).toBe('GET');
    req.flush(mockBreeds);
  });

  it('should fetch breed by id', () => {
    service.getBreedById('abys').subscribe((breed) => {
      expect(breed.id).toBe('abys');
    });

    const req = httpMock.expectOne((r) => r.url.includes('/breeds/abys'));
    req.flush({ id: 'abys', name: 'Abyssinian' });
  });

  it('should search breeds', () => {
    service.searchBreeds('bengal').subscribe((breeds) => {
      expect(breeds).toEqual([]);
    });

    const req = httpMock.expectOne((r) => r.url.includes('/breeds/search'));
    expect(req.request.params.get('q')).toBe('bengal');
    req.flush([]);
  });
});
