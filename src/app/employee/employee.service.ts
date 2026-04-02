import { Injectable, signal, computed } from '@angular/core';
import { Employee } from './employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  // --- Signal: master list of employees ---
 private _employees = signal<Employee[]>([
  { id: 1, firstName: 'Sara', lastName: 'Ahmed', email: 'sara.ahmed@corp.io', department: 'Engineering', salary: 95000 },
  { id: 2, firstName: 'Omar', lastName: 'Hassan', email: 'omar.hassan@corp.io', department: 'Product', salary: 88000 },
  { id: 3, firstName: 'Lina', lastName: 'Khalil', email: 'lina.khalil@corp.io', department: 'Design', salary: 76000 },
  { id: 4, firstName: 'Karim', lastName: 'Farouk', email: 'karim.farouk@corp.io', department: 'Finance', salary: 82000 },
  { id: 5, firstName: 'Nadia', lastName: 'Samir', email: 'nadia.samir@corp.io', department: 'Marketing', salary: 71000 },
  { id: 6, firstName: 'Ahmed', lastName: 'Zaki', email: 'ahmed.zaki@corp.io', department: 'Engineering', salary: 92000 },
  { id: 7, firstName: 'Mona', lastName: 'Ali', email: 'mona.ali@corp.io', department: 'HR', salary: 65000 },
  { id: 8, firstName: 'Youssef', lastName: 'Salem', email: 'youssef.salem@corp.io', department: 'Sales', salary: 72000 },
  { id: 9, firstName: 'Hoda', lastName: 'Ezzat', email: 'hoda.ezzat@corp.io', department: 'Product', salary: 85000 },
  { id: 10, firstName: 'Tarek', lastName: 'Nabil', email: 'tarek.nabil@corp.io', department: 'Finance', salary: 79000 },
  { id: 11, firstName: 'Salma', lastName: 'Fouad', email: 'salma.fouad@corp.io', department: 'Design', salary: 74000 },
  { id: 12, firstName: 'Mostafa', lastName: 'Kamal', email: 'mostafa.kamal@corp.io', department: 'Engineering', salary: 98000 },
  { id: 13, firstName: 'Dina', lastName: 'Mahmoud', email: 'dina.mahmoud@corp.io', department: 'Marketing', salary: 68000 },
  { id: 14, firstName: 'Khaled', lastName: 'Anwar', email: 'khaled.anwar@corp.io', department: 'Sales', salary: 71000 },
  { id: 15, firstName: 'Yasmin', lastName: 'Reda', email: 'yasmin.reda@corp.io', department: 'HR', salary: 63000 },
  { id: 16, firstName: 'Amr', lastName: 'Wagdy', email: 'amr.wagdy@corp.io', department: 'Engineering', salary: 89000 },
  { id: 17, firstName: 'Nour', lastName: 'Samy', email: 'nour.samy@corp.io', department: 'Product', salary: 87000 },
  { id: 18, firstName: 'Hany', lastName: 'Fathy', email: 'hany.fathy@corp.io', department: 'Finance', salary: 81000 },
  { id: 19, firstName: 'Mariam', lastName: 'Adel', email: 'mariam.adel@corp.io', department: 'Design', salary: 75000 },
  { id: 20, firstName: 'Sherif', lastName: 'Hamdy', email: 'sherif.hamdy@corp.io', department: 'Marketing', salary: 69000 },
  { id: 21, firstName: 'Zainab', lastName: 'Gaber', email: 'zainab.gaber@corp.io', department: 'Engineering', salary: 94000 },
  { id: 22, firstName: 'Ibrahim', lastName: 'Essam', email: 'ibrahim.essam@corp.io', department: 'Sales', salary: 73000 },
  { id: 23, firstName: 'Reem', lastName: 'Taha', email: 'reem.taha@corp.io', department: 'HR', salary: 64000 },
  { id: 24, firstName: 'Bassem', lastName: 'Yasser', email: 'bassem.yasser@corp.io', department: 'Product', salary: 86000 },
  { id: 25, firstName: 'Aya', lastName: 'Nasr', email: 'aya.nasr@corp.io', department: 'Finance', salary: 80000 },
  { id: 26, firstName: 'Samy', lastName: 'Mounir', email: 'samy.mounir@corp.io', department: 'Design', salary: 77000 },
  { id: 27, firstName: 'Ghada', lastName: 'Rashed', email: 'ghada.rashed@corp.io', department: 'Marketing', salary: 70000 },
  { id: 28, firstName: 'Wael', lastName: 'Soliman', email: 'wael.soliman@corp.io', department: 'Engineering', salary: 91000 },
  { id: 29, firstName: 'Mai', lastName: 'Hassan', email: 'mai.hassan@corp.io', department: 'Sales', salary: 72500 },
  { id: 30, firstName: 'Ehab', lastName: 'Ramzy', email: 'ehab.ramzy@corp.io', department: 'HR', salary: 66000 },
  { id: 31, firstName: 'Rania', lastName: 'Abdelaziz', email: 'rania.a@corp.io', department: 'Product', salary: 84000 },
  { id: 32, firstName: 'Adel', lastName: 'Refaat', email: 'adel.r@corp.io', department: 'Finance', salary: 83000 },
  { id: 33, firstName: 'Soha', lastName: 'Magdy', email: 'soha.m@corp.io', department: 'Design', salary: 75500 },
  { id: 34, firstName: 'Walid', lastName: 'Saied', email: 'walid.s@corp.io', department: 'Engineering', salary: 96000 },
  { id: 35, firstName: 'Lamia', lastName: 'Fares', email: 'lamia.f@corp.io', department: 'Marketing', salary: 71500 },
  { id: 36, firstName: 'Hassan', lastName: 'Badawy', email: 'hassan.b@corp.io', department: 'Sales', salary: 74000 },
  { id: 37, firstName: 'Dalia', lastName: 'Shaker', email: 'dalia.s@corp.io', department: 'HR', salary: 67000 },
  { id: 38, firstName: 'Fady', lastName: 'Maged', email: 'fady.m@corp.io', department: 'Product', salary: 88500 },
  { id: 39, firstName: 'Noha', lastName: 'Farid', email: 'noha.f@corp.io', department: 'Finance', salary: 81500 },
  { id: 40, firstName: 'Tamer', lastName: 'Hosny', email: 'tamer.h@corp.io', department: 'Design', salary: 76500 },
  { id: 41, firstName: 'Engy', lastName: 'Ashraf', email: 'engy.a@corp.io', department: 'Engineering', salary: 93000 },
  { id: 42, firstName: 'Amir', lastName: 'Khalil', email: 'amir.k@corp.io', department: 'Marketing', salary: 69500 },
  { id: 43, firstName: 'Sahar', lastName: 'Zayed', email: 'sahar.z@corp.io', department: 'Sales', salary: 73500 },
  { id: 44, firstName: 'Magdy', lastName: 'Younis', email: 'magdy.y@corp.io', department: 'HR', salary: 65500 },
  { id: 45, firstName: 'Ramy', lastName: 'Galal', email: 'ramy.g@corp.io', department: 'Product', salary: 89500 },
  { id: 46, firstName: 'Heba', lastName: 'Kamal', email: 'heba.k@corp.io', department: 'Finance', salary: 82500 },
  { id: 47, firstName: 'Ziad', lastName: 'Tarek', email: 'ziad.t@corp.io', department: 'Design', salary: 78000 },
  { id: 48, firstName: 'Inas', lastName: 'Nabil', email: 'inas.n@corp.io', department: 'Engineering', salary: 97000 },
  { id: 49, firstName: 'Mahmoud', lastName: 'Saeed', email: 'mahmoud.s@corp.io', department: 'Marketing', salary: 70500 },
  { id: 50, firstName: 'Alaa', lastName: 'Morsy', email: 'alaa.m@corp.io', department: 'Sales', salary: 74500 }
]);
  private _nextId = signal<number>(6);

  // --- Public readonly signal ---
  readonly employees = this._employees.asReadonly();

  // --- Computed: total count ---
  readonly totalCount = computed(() => this._employees().length);

  // --- Computed: department breakdown ---
  readonly departmentStats = computed(() => {
    const map = new Map<string, number>();
    for (const emp of this._employees()) {
      map.set(emp.department, (map.get(emp.department) ?? 0) + 1);
    }
    return map;
  });

  getAllEmployees(): Employee[] {
    return this._employees();
  }

  getEmployeeById(id: number): Employee | undefined {
    return this._employees().find(e => e.id === id);
  }

  addEmployee(employee: Omit<Employee, 'id'>): void {
    const newEmp: Employee = { ...employee, id: this._nextId() };
    this._employees.update(list => [...list, newEmp]);
    this._nextId.update(n => n + 1);
  }

  updateEmployee(id: number, updated: Omit<Employee, 'id'>): void {
    this._employees.update(list =>
      list.map(e => (e.id === id ? { ...updated, id } : e))
    );
  }

  deleteEmployee(id: number): void {
    this._employees.update(list => list.filter(e => e.id !== id));
  }
}
