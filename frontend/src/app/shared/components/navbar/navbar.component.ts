import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink, RouterLinkActive, MatToolbarModule,
    MatButtonModule, MatIconModule, MatMenuModule,
  ],
  template: `
    <mat-toolbar>
      <span class="logo" routerLink="/">
        <mat-icon>pets</mat-icon> CatApp
      </span>
      <span class="spacer"></span>

      <nav class="nav-links desktop-nav">
        <a mat-button routerLink="/breeds" routerLinkActive="active">
          <mat-icon>explore</mat-icon> Explorar
        </a>
        <a mat-button routerLink="/search" routerLinkActive="active">
          <mat-icon>search</mat-icon> Buscar
        </a>
        @if (authService.isLoggedIn()) {
          <a mat-button routerLink="/profile" routerLinkActive="active">
            <mat-icon>person</mat-icon> Perfil
          </a>
        } @else {
          <a mat-button routerLink="/auth/login" routerLinkActive="active">
            <mat-icon>login</mat-icon> Ingresar
          </a>
        }
      </nav>

      <button mat-icon-button class="mobile-menu" [matMenuTriggerFor]="menu">
        <mat-icon>menu</mat-icon>
      </button>
      <mat-menu #menu="matMenu">
        <a mat-menu-item routerLink="/breeds">
          <mat-icon>explore</mat-icon> Explorar
        </a>
        <a mat-menu-item routerLink="/search">
          <mat-icon>search</mat-icon> Buscar
        </a>
        @if (authService.isLoggedIn()) {
          <a mat-menu-item routerLink="/profile">
            <mat-icon>person</mat-icon> Perfil
          </a>
        } @else {
          <a mat-menu-item routerLink="/auth/login">
            <mat-icon>login</mat-icon> Ingresar
          </a>
        }
      </mat-menu>
    </mat-toolbar>
  `,
  styles: [`
    :host { position: sticky; top: 0; z-index: 100; }
    mat-toolbar {
      background: rgba(255, 255, 255, 0.72);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border-bottom: 0.5px solid var(--color-separator);
      color: var(--color-label);
      box-shadow: none;
      height: 3.5rem;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      cursor: pointer;
      font-weight: 600;
      font-size: 1.25rem;
      letter-spacing: -0.02em;
      color: var(--color-label);
      transition: opacity var(--transition-fast);
    }
    .logo mat-icon { color: var(--color-primary); }
    .logo:hover { opacity: 0.7; }
    .spacer { flex: 1; }
    .desktop-nav a {
      border-radius: var(--radius-lg);
      color: var(--color-label-secondary);
      font-weight: 500;
      letter-spacing: -0.01em;
      transition: color var(--transition-fast), background var(--transition-fast);
    }
    .desktop-nav a:hover {
      background: var(--color-fill-tertiary);
      color: var(--color-label);
    }
    .desktop-nav a.active {
      color: var(--color-primary);
      background: rgba(0, 122, 255, 0.08);
      font-weight: 600;
    }
    .desktop-nav mat-icon { font-size: 1.125rem; margin-right: var(--space-1); }
    .mobile-menu { display: none; color: var(--color-label); }
    @media (max-width: 735px) {
      .desktop-nav { display: none; }
      .mobile-menu { display: flex; }
    }
  `],
})
export class NavbarComponent {
  constructor(public authService: AuthService) {}
}
