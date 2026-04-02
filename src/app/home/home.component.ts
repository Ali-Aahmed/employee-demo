import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../employee/employee.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private empService = inject(EmployeeService);

  totalCount = this.empService.totalCount;
  deptStats  = this.empService.departmentStats;

  // Computed: average salary
  avgSalary = computed(() => {
    const list = this.empService.employees();
    const withSalary = list.filter(e => e.salary);
    if (!withSalary.length) return 0;
    const sum = withSalary.reduce((acc, e) => acc + (e.salary ?? 0), 0);
    return Math.round(sum / withSalary.length / 1000);
  });

  // Computed: department list as array for @for
  deptList = computed(() =>
    Array.from(this.deptStats().entries()).map(([name, count]) => ({ name, count }))
  );

  // Computed: max count for bar width
  maxDeptCount = computed(() =>
    Math.max(...Array.from(this.deptStats().values()), 1)
  );

  techs = [
    'Angular 21', 'Standalone Components', 'Angular Signals',
    'Reactive Forms', '@if / @for', 'Lazy Loading', 'SCSS',
  ];

  deptColor: Record<string, string> = {
    Engineering: '#378ADD', Product: '#7F77DD', Finance: '#1D9E75',
    Design: '#EF9F27', Marketing: '#D85A30', 'Human Resources': '#BA7517',
    Operations: '#534AB7', Legal: '#E24B4A',
  };

  deptBg: Record<string, string> = {
    Engineering: '#E6F1FB', Product: '#EEEDFE', Finance: '#E1F5EE',
    Design: '#FAEEDA', Marketing: '#FAECE7', 'Human Resources': '#FAEEDA',
    Operations: '#EEEDFE', Legal: '#FCEBEB',
  };

  getBarWidth(count: number): string {
    return `${Math.round((count / this.maxDeptCount()) * 100)}%`;
  }
}
