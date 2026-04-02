import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <span>Employee Management Demo &copy; 2026 -</span>
       <span>Developed by: <strong>Ali A. Ahmed</strong></span>
    </footer>
  `,
  styles: [`
    .footer {
      display: flex; align-items: center; justify-content: center; gap: .5rem;
      padding: 1.25rem; border-top: 1.5px solid var(--border);
      font-size: .82rem; color: var(--text-muted); font-weight: 500;
      background: var(--surface);
    }
    .sep { opacity: .4; }
  `],
})
export class FooterComponent {}
