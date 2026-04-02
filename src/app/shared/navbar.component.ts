import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <a routerLink="/" class="nav-brand">
        <div class="brand-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        </div>
        <span class="brand-name">EmpTrack</span>
      </a>

      <div style="text-align: left;" class="nav-links" [class.open]="menuOpen()">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" class="nav-link">Home</a>
        <a routerLink="/employees" routerLinkActive="active" class="nav-link">Employees</a>
        <!-- <a routerLink="/employees/add" class="btn btn-primary nav-cta">+ Add Employee</a> -->
      </div>

      <button class="hamburger" (click)="menuOpen.set(!menuOpen())" [class.open]="menuOpen()">
        <span></span><span></span><span></span>
      </button>
    </nav>
  `,
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  menuOpen = signal(false);
}
