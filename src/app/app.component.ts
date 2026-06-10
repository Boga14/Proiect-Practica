import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    <header class="site-header">
      <div class="container">
        <a class="logo" routerLink="/">Periferice</a>
        <nav class="nav">
          <a routerLink="/">Home</a>
          <a routerLink="/login">Login</a>
          <a routerLink="/register">Register</a>
        </nav>
      </div>
    </header>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [
    `:host{display:block;font-family:Inter,system-ui,Segoe UI,Roboto,"Helvetica Neue",Arial} .site-header{background:#ffffff;padding:12px 0;box-shadow:0 2px 8px rgba(0,0,0,0.05)} .container{max-width:1100px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;padding:0 16px} .logo{font-weight:700;color:#2b6f4a;text-decoration:none;font-size:18px} .nav a{margin-left:12px;color:#374151;text-decoration:none}`,
  ],
})
export class AppComponent {}