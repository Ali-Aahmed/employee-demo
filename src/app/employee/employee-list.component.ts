import { Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { EmployeeService } from './employee.service';
import { Employee } from './employee.model';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.scss',
})
export class EmployeeListComponent {
  private router = inject(Router);
  private empService = inject(EmployeeService);

  // Signal: search query
  searchQuery = signal('');

  // Computed: filtered employees based on search
  filteredEmployees = computed(() => {
    const q = this.searchQuery().toLowerCase();
    if (!q) return this.empService.employees();
    return this.empService.employees().filter(e =>
      `${e.firstName} ${e.lastName} ${e.email} ${e.department}`.toLowerCase().includes(q)
    );
  });

  totalCount = this.empService.totalCount;

  // Signal: which employee id is pending deletion (for confirm UI)
  pendingDeleteId = signal<number | null>(null);

  onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  editEmployee(id: number): void {
    this.router.navigate(['/employees/edit', id]);
  }

  requestDelete(id: number): void {
    this.pendingDeleteId.set(id);
  }

  confirmDelete(): void {
    const id = this.pendingDeleteId();
    if (id !== null) {
      this.empService.deleteEmployee(id);
      this.pendingDeleteId.set(null);
    }
  }

  cancelDelete(): void {
    this.pendingDeleteId.set(null);
  }

  getInitials(emp: Employee): string {
    return `${emp.firstName[0]}${emp.lastName[0]}`.toUpperCase();
  }

  getDeptColor(dept: string): string {
    const colors: Record<string, string> = {
      Engineering: '#6366f1', Marketing: '#ec4899', 'Human Resources': '#f59e0b',
      Finance: '#10b981', Operations: '#3b82f6', Design: '#8b5cf6',
      Product: '#06b6d4', Legal: '#ef4444',
    };
    return colors[dept] ?? '#64748b';
  }
}
