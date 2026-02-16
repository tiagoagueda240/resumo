import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MetricItem } from './daily-summary.model';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-daily-summary',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatTooltipModule, MatButtonModule],
  templateUrl: './daily-summary.component.html',
  styleUrls: ['./daily-summary.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DailySummaryComponent {
  @Input() userName: string = '';
  @Input() metrics: MetricItem[] = [];
  @Input() isLoading: boolean = false;

  getTooltipText(item: MetricItem): string {
    // Usar array filter/join evita strings com "undefined" ou espaços extras
    const parts = [item.infoText, item.source ? `Fonte: ${item.source}` : null];
    return parts.filter(Boolean).join('\n\n');
  }
}