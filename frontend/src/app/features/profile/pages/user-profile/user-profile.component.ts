import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [DatePipe, MatCardModule, MatButtonModule, MatIconModule, MatDividerModule],
  template: `
    <div class="profile-container">
      @if (authService.user(); as user) {
        <div class="profile-header">
          <div class="avatar">
            <span class="avatar-initial">{{ user.nombre.charAt(0).toUpperCase() }}</span>
          </div>
          <h1>{{ user.nombre }}</h1>
          <p class="email">{{ user.email }}</p>
        </div>

        <mat-card class="info-card">
          <mat-card-content>
            <div class="info-row">
              <mat-icon>person</mat-icon>
              <div>
                <span class="label">Nombre</span>
                <span class="value">{{ user.nombre }}</span>
              </div>
            </div>
            <mat-divider />
            <div class="info-row">
              <mat-icon>email</mat-icon>
              <div>
                <span class="label">Email</span>
                <span class="value">{{ user.email }}</span>
              </div>
            </div>
            <mat-divider />
            <div class="info-row">
              <mat-icon>calendar_today</mat-icon>
              <div>
                <span class="label">Miembro desde</span>
                <span class="value">{{ user.createdAt | date:'longDate' }}</span>
              </div>
            </div>
            <mat-divider />
            <div class="info-row">
              <mat-icon>verified_user</mat-icon>
              <div>
                <span class="label">Estado</span>
                <span class="value status-active">Activo</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <button mat-stroked-button color="warn" (click)="logout()" class="logout-btn">
          <mat-icon>logout</mat-icon> Cerrar sesión
        </button>
      }
    </div>
  `,
  styles: [`
    .profile-container {
      max-width: 28rem;
      margin: var(--space-8) auto;
      padding: var(--space-4);
    }
    .profile-header {
      text-align: center;
      margin-bottom: var(--space-6);
    }
    .avatar {
      width: 5rem;
      height: 5rem;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--color-primary), #5AC8FA);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto var(--space-4);
      box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
    }
    .avatar-initial {
      color: white;
      font-size: 2rem;
      font-weight: 600;
    }
    .profile-header h1 {
      margin: 0;
      color: var(--color-label);
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .email { color: var(--color-label-secondary); margin: var(--space-1) 0 0; }
    .info-card { border-radius: var(--radius-xl); }
    .info-row {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      padding: var(--space-3) 0;
    }
    .info-row mat-icon { color: var(--color-primary); }
    .info-row div { display: flex; flex-direction: column; }
    .label { font-size: 0.75rem; color: var(--color-label-tertiary); text-transform: uppercase; letter-spacing: 0.05rem; }
    .value { font-size: 0.95rem; color: var(--color-label); margin-top: 0.125rem; }
    .status-active { color: var(--color-success); font-weight: 500; }
    .logout-btn {
      width: 100%;
      margin-top: var(--space-6);
      height: 2.75rem;
    }
  `],
})
export class UserProfileComponent {
  constructor(
    public authService: AuthService,
    private router: Router,
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
