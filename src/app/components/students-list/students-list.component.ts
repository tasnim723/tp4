import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { AuthService } from '../../services/auth.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-students-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './students-list.component.html',
})
export class StudentsListComponent implements OnInit {
  students: Student[] = [];
  errorMessage = '';

  constructor(
    private service: StudentService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents() {
    this.service.getAll().subscribe((data) => (this.students = data));
  }

  editStudent(id: number) {
    this.router.navigate(['/edit', id]);
  }

  deleteStudent(id: number) {
    // Vérifier si l'utilisateur est admin
    if (!this.authService.isAdmin()) {
      alert('You must be an administrator to delete students.');
      return;
    }

    if (confirm('Are you sure you want to delete this student?')) {
      this.service.delete(id).subscribe({
        next: () => {
          this.loadStudents();
          this.errorMessage = '';
        },
        error: (error) => {
          console.error('Delete error:', error);
          if (error.status === 403) {
            this.errorMessage =
              'Access denied: Only administrators can delete students.';
          } else if (error.status === 401) {
            this.errorMessage = 'You must be logged in to delete students.';
          } else {
            this.errorMessage = 'An error occurred while deleting the student.';
          }
          alert(this.errorMessage);
        },
      });
    }
  }

  addStudent() {
    this.router.navigate(['/add']);
  }
}
