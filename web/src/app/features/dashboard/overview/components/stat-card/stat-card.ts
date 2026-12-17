import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  imports: [
    CommonModule
  ],
  selector: 'app-stat-card',
  standalone: true,
  styleUrl: './stat-card.scss',
  templateUrl: './stat-card.html',
})
export class StatCard {
  @Input() title = '';
  @Input() value: string | number = '';
  @Input() unit = '';
  @Input() icon = '';
  ngOnInit(): void {
    console.log('StatCard initialized with title:', this.title, 'value:', this.value, 'unit:', this.unit, 'icon:', this.icon);
  }
}
