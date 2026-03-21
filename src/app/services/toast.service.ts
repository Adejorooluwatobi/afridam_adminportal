import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
  leaving?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private counter = 0;
  toasts = signal<Toast[]>([]);

  private add(type: ToastType, message: string): void {
    const current = this.toasts();
    // Limit to 3 at once
    if (current.length >= 3) {
      this.dismiss(current[0].id);
    }

    const id = ++this.counter;
    this.toasts.update(t => [...t, { id, type, message }]);

    // Auto dismiss after 4 seconds
    setTimeout(() => this.dismiss(id), 4000);
  }

  dismiss(id: number): void {
    // Mark as leaving for animation
    this.toasts.update(t => t.map(toast => toast.id === id ? { ...toast, leaving: true } : toast));
    // Actually remove after animation
    setTimeout(() => {
      this.toasts.update(t => t.filter(toast => toast.id !== id));
    }, 300);
  }

  success(message: string): void { this.add('success', message); }
  error(message: string): void { this.add('error', message); }
  warning(message: string): void { this.add('warning', message); }
  info(message: string): void { this.add('info', message); }
}
