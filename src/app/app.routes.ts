import { Routes } from '@angular/router';
import { LayoutComponent } from './shared/layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoginComponent } from './pages/login/login.component';
import { UserProfileComponent } from './pages/user-profile/user-profile.component';
import { UsersListComponent } from './pages/users-list/users-list.component';
import { AppointmentListComponent } from './pages/appointment-list/appointment-list.component';
import { AppointmentViewComponent } from './pages/appointment-view/appointment-view.component';
import { PricePlanListComponent } from './pages/price-plan-list/price-plan-list.component';
import { PricePlanViewComponent } from './pages/price-plan-view/price-plan-view.component';
import { PricePlanCreateComponent } from './pages/price-plan-create/price-plan-create.component';
import { PricePlanEditComponent } from './pages/price-plan-edit/price-plan-edit.component';
import { SubscriptionViewComponent } from './pages/subscription-view/subscription-view.component';
import { SpecialistListComponent } from './pages/specialist-list/specialist-list.component';
import { SpecialistViewComponent } from './pages/specialist-view/specialist-view.component';
import { ScanListComponent } from './pages/scan-list/scan-list.component';
import { ScanViewComponent } from './pages/scan-view/scan-view.component';
import { ProductListComponent } from './pages/product-list/product-list.component';
import { ProductViewComponent } from './pages/product-view/product-view.component';
import { OrderListComponent } from './pages/order-list/order-list.component';
import { OrderViewComponent } from './pages/order-view/order-view.component';
import { CategoryListComponent } from './pages/category-list/category-list.component';
import { CategoryViewComponent } from './pages/category-view/category-view.component';
import { CategoryCreateComponent } from './pages/category-create/category-create.component';
import { CategoryEditComponent } from './pages/category-edit/category-edit.component';
import { VendorListComponent } from './pages/vendor-list/vendor-list.component';
import { VendorViewComponent } from './pages/vendor-view/vendor-view.component';
import { TransactionListComponent } from './pages/transaction-list/transaction-list.component';
import { TransactionViewComponent } from './pages/transaction-view/transaction-view.component';
import { OrgWalletViewComponent } from './pages/org-wallet-view/org-wallet-view.component';
import { WithdrawalListComponent } from './pages/withdrawal-list/withdrawal-list.component';
import { WithdrawalViewComponent } from './pages/withdrawal-view/withdrawal-view.component';
import { AdminListComponent } from './pages/admin-list/admin-list.component';
import { AdminViewComponent } from './pages/admin-view/admin-view.component';
import { AdminCreateComponent } from './pages/admin-create/admin-create.component';
import { AdminEditComponent } from './pages/admin-edit/admin-edit.component';
import { WebhookListComponent } from './pages/webhook-list/webhook-list.component';
import { WebhookViewComponent } from './pages/webhook-view/webhook-view.component';

// Original Pages
import { RecordsComponent } from './pages/records/records.component';
import { ViewRecordComponent } from './pages/view-record/view-record.component';
import { NewRecordComponent } from './pages/new-record/new-record.component';
import { EditRecordComponent } from './pages/edit-record/edit-record.component';
import { SettingsComponent } from './pages/settings/settings.component';

import { AuthGuard } from './authGuard/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'page',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      
      // Users
      { path: 'users', component: UsersListComponent },
      { path: 'users/:id', component: UserProfileComponent },
      
      // Appointments
      { path: 'appointments', component: AppointmentListComponent },
      { path: 'appointments/:id', component: AppointmentViewComponent },
      
      // Price Plans
      { path: 'price-plans', component: PricePlanListComponent },
      { path: 'price-plans/new', component: PricePlanCreateComponent },
      { path: 'price-plans/:id', component: PricePlanViewComponent },
      { path: 'price-plans/:id/edit', component: PricePlanEditComponent },
      
      // Subscriptions
      { path: 'subscriptions', component: SubscriptionViewComponent },
      
      // Specialists
      { path: 'specialists', component: SpecialistListComponent },
      { path: 'specialists/:id', component: SpecialistViewComponent },
      
      // Scans
      { path: 'scans', component: ScanListComponent },
      { path: 'scans/:id', component: ScanViewComponent },
      
      // E-commerce
      { path: 'products', component: ProductListComponent },
      { path: 'products/:id', component: ProductViewComponent },
      { path: 'orders', component: OrderListComponent },
      { path: 'orders/:id', component: OrderViewComponent },
      { path: 'categories', component: CategoryListComponent },
      { path: 'categories/new', component: CategoryCreateComponent },
      { path: 'categories/:id', component: CategoryViewComponent },
      { path: 'categories/:id/edit', component: CategoryEditComponent },
      { path: 'vendors', component: VendorListComponent },
      { path: 'vendors/:id', component: VendorViewComponent },
      
      // Financials
      { path: 'transactions', component: TransactionListComponent },
      { path: 'transactions/:id', component: TransactionViewComponent },
      { path: 'organisation-wallet', component: OrgWalletViewComponent },
      { path: 'withdrawals', component: WithdrawalListComponent },
      { path: 'withdrawals/:id', component: WithdrawalViewComponent },
      
      // System
      { path: 'admins', component: AdminListComponent },
      { path: 'admins/new', component: AdminCreateComponent },
      { path: 'admins/:id', component: AdminViewComponent },
      { path: 'admins/:id/edit', component: AdminEditComponent },
      { path: 'webhooks', component: WebhookListComponent },
      { path: 'webhooks/:id', component: WebhookViewComponent },

      // Original Record Routes
      { path: 'records', component: RecordsComponent },
      { path: 'records/new', component: NewRecordComponent },
      { path: 'records/:id', component: ViewRecordComponent },
      { path: 'records/:id/edit', component: EditRecordComponent },
      { path: 'settings', component: SettingsComponent },
    ]
  }
];
