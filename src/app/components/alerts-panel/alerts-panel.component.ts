import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { AlertItem } from './alerts-panel.model';

@Component({
  selector: 'app-alerts-panel',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './alerts-panel.component.html',
  styleUrls: ['./alerts-panel.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AlertsPanelComponent {
  @Input({ required: true }) alerts: AlertItem[] = [];
  @Input() isLoading = false;

  // Data de hoje formatada conforme o design (Hoje, DD/MM/AAAA)
  readonly today = `Hoje, ${new Date().toLocaleDateString('pt-PT')}`;

  trackById(index: number, item: AlertItem): string | number {
    return item.id;
  }
}