import { Component, Input, OnChanges, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BarSegment } from './stacked-bar.model';

@Component({
  selector: 'app-stacked-bar',
  standalone: true,
  imports: [CommonModule, MatTooltipModule],
  templateUrl: './stacked-bar.component.html',
  styleUrls: ['./stacked-bar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StackedBarComponent implements OnChanges {
  @Input() title: string = '';
  @Input() data: BarSegment[] = [];
  @Input() isLoading: boolean = false;
  @Input() totalDisplay: number | null = null;

  // NOVO: Controla se é um cartão (com fundo/padding) ou apenas o gráfico (plano)
  @Input() isCard: boolean = false;

  processedSegments: any[] = [];
  calculatedTotal: number = 0;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['data'] || changes['totalDisplay']) {
      this.calculateBar();
    }
  }

  private calculateBar() {
    if (!this.data || !Array.isArray(this.data)) {
      this.resetData();
      return;
    }

    const sumValues = this.data.reduce((acc, curr) => acc + (curr.value || 0), 0);
    this.calculatedTotal = this.totalDisplay !== null ? this.totalDisplay : sumValues;

    if (sumValues === 0) {
      this.processedSegments = [];
      return;
    }

    this.processedSegments = this.data.map(item => {
      const percent = sumValues > 0 ? (item.value / sumValues) * 100 : 0;
      return {
        ...item,
        widthPercent: parseFloat(percent.toFixed(2))
      };
    });
  }

  private resetData() {
    this.processedSegments = [];
    this.calculatedTotal = 0;
  }

  trackByIndex(index: number): number {
    return index;
  }
}