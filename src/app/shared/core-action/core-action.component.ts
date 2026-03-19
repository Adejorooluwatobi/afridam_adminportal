import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-core-action',
  standalone: true,
  templateUrl: './core-action.component.html',
  styleUrl: './core-action.component.css'
})
export class CoreActionComponent {
  @Output() onClick = new EventEmitter<void>();
}
