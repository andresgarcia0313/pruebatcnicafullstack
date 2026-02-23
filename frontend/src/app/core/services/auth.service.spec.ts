import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should not be logged in initially', () => {
    expect(service.isLoggedIn()).toBeFalsy();
  });

  it('should login and store user', () => {
    const mockResponse = {
      user: { id: '1', email: 'test@test.com', nombre: 'Test' },
      token: 'jwt-token',
    };

    service.login('test@test.com', '123456').subscribe((res) => {
      expect(res.token).toBe('jwt-token');
      expect(service.isLoggedIn()).toBeTruthy();
      expect(service.user()?.email).toBe('test@test.com');
    });

    const req = httpMock.expectOne((r) => r.url.includes('/login'));
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should logout and clear storage', () => {
    localStorage.setItem('token', 'test');
    localStorage.setItem('user', '{}');
    service.logout();

    expect(service.isLoggedIn()).toBeFalsy();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('should register a user', () => {
    const mockUser = { id: '1', email: 'new@test.com', nombre: 'New' };

    service.register('new@test.com', '123456', 'New').subscribe((user) => {
      expect(user.email).toBe('new@test.com');
    });

    const req = httpMock.expectOne((r) => r.url.includes('/register'));
    expect(req.request.method).toBe('GET');
    req.flush(mockUser);
  });
});
