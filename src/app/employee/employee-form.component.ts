import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from './employee.service';
import { DEPARTMENTS } from './employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.scss',
})
export class EmployeeFormComponent implements OnInit {
  private fb     = inject(FormBuilder);
  private route  = inject(ActivatedRoute);
  private router = inject(Router);
  private empService = inject(EmployeeService);

  departments = DEPARTMENTS;

  // Signal: are we in edit mode?
  isEditMode = signal(false);
  editId     = signal<number | null>(null);

  // Signal: submission state
  isSubmitting = signal(false);
  submitSuccess = signal(false);

  // Reactive form
  form = this.fb.group({
    firstName:  ['', [Validators.required, Validators.minLength(2)]],
    lastName:   ['', [Validators.required, Validators.minLength(2)]],
    email:      ['', [Validators.required, Validators.email]],
    department: ['', Validators.required],
    salary:     [null as number | null, [Validators.min(0)]],
  });

  // Computed: form validity as signal (synced on every value change via signal)
  formValid = signal(false);

  // Computed: page title
  pageTitle = computed(() => this.isEditMode() ? 'Edit Employee' : 'Add Employee');
  submitLabel = computed(() => this.isEditMode() ? 'Save Changes' : 'Add Employee');

  ngOnInit(): void {
    // Sync form validity to signal on every change
    this.form.statusChanges.subscribe(() => {
      this.formValid.set(this.form.valid);
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const emp = this.empService.getEmployeeById(+idParam);
      if (emp) {
        this.isEditMode.set(true);
        this.editId.set(emp.id);
        this.form.patchValue({
          firstName:  emp.firstName,
          lastName:   emp.lastName,
          email:      emp.email,
          department: emp.department,
          salary:     emp.salary ?? null,
        });
        this.formValid.set(this.form.valid);
      } else {
        this.router.navigate(['/employees']);
      }
    }
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }

    this.isSubmitting.set(true);
    const value = this.form.getRawValue();
    const payload = {
      firstName:  value.firstName!,
      lastName:   value.lastName!,
      email:      value.email!,
      department: value.department!,
      salary:     value.salary ?? undefined,
    };

    // Simulate a brief async (shows signals in action)
    setTimeout(() => {
      if (this.isEditMode()) {
        this.empService.updateEmployee(this.editId()!, payload);
      } else {
        this.empService.addEmployee(payload);
      }
      this.isSubmitting.set(false);
      this.submitSuccess.set(true);
      setTimeout(() => this.router.navigate(['/employees']), 900);
    }, 600);
  }

  // Helper: is a control invalid and touched?
  isInvalid(ctrl: string): boolean {
    const c = this.form.get(ctrl);
    return !!(c && c.invalid && c.touched);
  }

  getError(ctrl: string): string {
    const c = this.form.get(ctrl);
    if (!c || !c.errors) return '';
    if (c.errors['required'])   return 'This field is required.';
    if (c.errors['email'])      return 'Enter a valid email address.';
    if (c.errors['minlength'])  return `Minimum ${c.errors['minlength'].requiredLength} characters.`;
    if (c.errors['min'])        return 'Salary must be 0 or greater.';
    return '';
  }
}
