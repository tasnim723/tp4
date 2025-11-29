import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ReactiveFormsModule,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

// ✅ Custom validator: student must be at least 20 years old
function ageValidator(control: AbstractControl) {
  if (!control.value) return null;
  const birth = new Date(control.value);
  const age = new Date().getFullYear() - birth.getFullYear();
  return age < 20 ? { underAge: true } : null;
}

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-form.component.html',
})
export class StudentFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  id!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    public router: Router,
    private service: StudentService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      birthDate: ['', [Validators.required, ageValidator]],
    });

    this.id = +this.route.snapshot.paramMap.get('id')!;
    if (this.id) {
      this.isEdit = true;
      this.service.getById(this.id).subscribe((s) => this.form.patchValue(s));
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    const student: Student = this.form.value;
    if (this.isEdit) {
      this.service
        .update(this.id, student)
        .subscribe(() => this.router.navigate(['/']));
    } else {
      this.service.create(student).subscribe(() => this.router.navigate(['/']));
    }
  }
}
