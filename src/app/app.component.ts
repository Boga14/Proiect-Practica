import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <header class="site-header">
      <div class="container">
        <a class="logo" routerLink="/">Periferice</a>
        <nav class="nav">
          <a routerLink="/">Home</a>
          <ng-container *ngIf="(user$ | async) as user; else loggedOut">
            <div class="user-block">
              <div class="user-name">{{ user.name }}</div>
              <div class="user-sub">utilizator</div>
              <a class="logout" (click)="logout()">Logout</a>
            </div>
          </ng-container>
          <ng-template #loggedOut>
            <a routerLink="/login">Login</a>
          </ng-template>
        </nav>
      </div>
    </header>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [
    `:host{display:block;font-family:Inter,system-ui,Segoe UI,Roboto,"Helvetica Neue",Arial} .site-header{background:#ffffff;padding:12px 0;box-shadow:0 2px 8px rgba(0,0,0,0.05)} .container{max-width:1100px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;padding:0 16px} .logo{font-weight:700;color:#2b6f4a;text-decoration:none;font-size:18px} .nav a{margin-left:12px;color:#374151;text-decoration:none} .user-block{display:flex;flex-direction:column;align-items:flex-end} .user-name{font-weight:700} .user-sub{font-size:12px;color:#6b7280}`,
  ],
})
export class AppComponent {
  private auth = inject(AuthService);
  user$ = this.auth.user$;

  logout() {
    this.auth.logout();
  }
}