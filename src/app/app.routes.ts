import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { StudentsListComponent } from './components/students-list/students-list.component';
import { StudentFormComponent } from './components/student-form/student-form.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Routes publiques
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Routes protégées
  {
    path: '',
    component: StudentsListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'students',
    component: StudentsListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'add',
    component: StudentFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'edit/:id',
    component: StudentFormComponent,
    canActivate: [authGuard],
  },

  // Redirection par défaut
  { path: '**', redirectTo: '' },
];
