import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule, RouterLink, MatCardModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatIconModule, MatSnackBarModule,
  ],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <mat-card-header>
          <mat-icon class="auth-icon">person_add</mat-icon>
          <mat-card-title>Registro</mat-card-title>
          <mat-card-subtitle>Crea tu cuenta</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline">
              <mat-label>Nombre</mat-label>
              <input matInput formControlName="nombre" />
              <mat-icon matPrefix>person</mat-icon>
              <mat-error>El nombre es requerido</mat-error>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email" />
              <mat-icon matPrefix>email</mat-icon>
              <mat-error>
                @if (form.get('email')?.hasError('required')) { El email es requerido }
                @else if (form.get('email')?.hasError('email')) { Ingresa un email válido }
              </mat-error>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Contraseña</mat-label>
              <input matInput formControlName="password" [type]="hidePassword() ? 'password' : 'text'" />
              <mat-icon matPrefix>lock</mat-icon>
              <button mat-icon-button matSuffix type="button" (click)="hidePassword.set(!hidePassword())">
                <mat-icon>{{ hidePassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
              <mat-error>
                @if (form.get('password')?.hasError('required')) { La contraseña es requerida }
                @else if (form.get('password')?.hasError('minlength')) { Mínimo 6 caracteres }
              </mat-error>
            </mat-form-field>
            <button mat-raised-button color="primary" type="submit"
              [disabled]="form.invalid || loading()">
              {{ loading() ? 'Registrando...' : 'Registrarse' }}
            </button>
          </form>
          <p class="link">¿Ya tienes cuenta? <a routerLink="/auth/login">Inicia sesión</a></p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .auth-container { max-width: 25rem; margin: var(--space-12) auto; padding: var(--space-4); }
    .auth-card { border-radius: var(--radius-xl); box-shadow: var(--shadow-md); }
    .auth-icon { font-size: 2rem; width: 2rem; height: 2rem; color: var(--color-primary); margin-right: var(--space-2); }
    form { display: flex; flex-direction: column; gap: var(--space-2); }
    mat-form-field { width: 100%; }
    button[type="submit"] { width: 100%; height: 2.75rem; font-size: 1rem; }
    .link { text-align: center; margin-top: var(--space-4); color: var(--color-label-secondary); }
    .link a { color: var(--color-primary); text-decoration: none; font-weight: 500; }
    .link a:hover { text-decoration: underline; }
  `],
})
export class RegisterComponent {
  form: FormGroup;
  loading = signal(false);
  hidePassword = signal(true);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    const { email, password, nombre } = this.form.value;
    this.authService.register(email, password, nombre).subscribe({
      next: () => {
        this.snackBar.open('Registro exitoso. Inicia sesión.', 'Cerrar', { duration: 3000 });
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.loading.set(false);
        this.snackBar.open(err.message || 'Error al registrar', 'Cerrar', { duration: 4000 });
      },
    });
  }
}
