import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './shared/layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { RecordsComponent } from './pages/records/records.component';
import { NewRecordComponent } from './pages/new-record/new-record.component';
import { EditRecordComponent } from './pages/edit-record/edit-record.component';
import { ViewRecordComponent } from './pages/view-record/view-record.component';
import { UserProfileComponent } from './pages/user-profile/user-profile.component';
import { SettingsComponent } from './pages/settings/settings.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'records', component: RecordsComponent },
      { path: 'new-record', component: NewRecordComponent },
      { path: 'edit-record', component: EditRecordComponent },
      { path: 'view-record', component: ViewRecordComponent },
      { path: 'user-profile', component: UserProfileComponent },
      { path: 'settings', component: SettingsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
