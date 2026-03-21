import { Injectable, TemplateRef } from '@angular/core';
import { ToastService } from './toast.service';

/**
 * ToastrService is a lightweight wrapper kept for backward-compatibility.
 * All toast calls are delegated to ToastService (our custom, auto-dismissing system).
 */
@Injectable({ providedIn: 'root' })
export class ToastrService {
  constructor(private toastService: ToastService) {}

  success(message: string): void { this.toastService.success(message); }
  error(message: string): void { this.toastService.error(message); }
  warning(message: string): void { this.toastService.warning(message); }
  info(message: string): void { this.toastService.info(message); }

  /** Legacy show() kept for any direct callers */
  show(textOrTpl: string | TemplateRef<any>, options: any = {}): void {
    this.toastService.info(typeof textOrTpl === 'string' ? textOrTpl : '');
  }
}
