import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, Toast } from '../../services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      <div 
        *ngFor="let t of toastService.toasts(); trackBy: trackById"
        class="toast"
        [class]="'toast toast-' + t.type + (t.leaving ? ' toast-leaving' : '')"
      >
        <div class="toast-icon">
          <!-- Success check -->
          <svg *ngIf="t.type === 'success'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          <!-- Error X -->
          <svg *ngIf="t.type === 'error'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          <!-- Warning ! -->
          <svg *ngIf="t.type === 'warning'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <!-- Info i -->
          <svg *ngIf="t.type === 'info'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        </div>
        <span class="toast-msg">{{ t.message }}</span>
        <button class="toast-close" (click)="toastService.dismiss(t.id)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      pointer-events: none;
    }
    .toast {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 13px 16px;
      border-radius: 12px;
      background: #111827;
      border: 1px solid #1e2d45;
      color: #e2e8f0;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      font-weight: 500;
      min-width: 280px;
      max-width: 420px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.5);
      pointer-events: all;
      animation: toast-in 0.3s ease forwards;
      position: relative;
      overflow: hidden;
    }
    .toast::before {
      content: '';
      position: absolute;
      left: 0; top: 0; bottom: 0;
      width: 4px;
      border-radius: 12px 0 0 12px;
    }
    .toast-success::before { background: #22c55e; }
    .toast-error::before   { background: #ef4444; }
    .toast-warning::before { background: #f59e0b; }
    .toast-info::before    { background: #3b82f6; }

    .toast-leaving {
      animation: toast-out 0.3s ease forwards;
    }
    .toast-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
    }
    .toast-icon svg {
      width: 18px;
      height: 18px;
    }
    .toast-success .toast-icon { color: #22c55e; }
    .toast-error   .toast-icon { color: #ef4444; }
    .toast-warning .toast-icon { color: #f59e0b; }
    .toast-info    .toast-icon { color: #3b82f6; }

    .toast-msg { flex: 1; line-height: 1.4; }

    .toast-close {
      background: none;
      border: none;
      cursor: pointer;
      color: #64748b;
      padding: 0;
      width: 18px;
      height: 18px;
      flex-shrink: 0;
      transition: color 0.15s;
    }
    .toast-close:hover { color: #e2e8f0; }
    .toast-close svg { width: 16px; height: 16px; }

    @keyframes toast-in {
      from { transform: translateX(110%); opacity: 0; }
      to   { transform: translateX(0);   opacity: 1; }
    }
    @keyframes toast-out {
      from { transform: translateX(0);   opacity: 1; }
      to   { transform: translateX(110%); opacity: 0; }
    }
  `]
})
export class ToastContainerComponent {
  toastService = inject(ToastService);
  trackById(_: number, t: Toast) { return t.id; }
}
