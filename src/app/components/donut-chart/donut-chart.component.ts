import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartSegment } from './donut-chart.model';

@Component({
  selector: 'app-donut-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './donut-chart.component.html',
  styleUrls: ['./donut-chart.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DonutChartComponent implements OnChanges {
  @Input() data: ChartSegment[] = [];
  @Input() title: string = '';
  @Input() hasBackground: boolean = true;

  // --- NOVOS INPUTS DE TAMANHO ---
  /** Altura desejada do gráfico em pixels (padrão: 90) */
  @Input() chartHeight: number = 90;

  /** Altura máxima permitida em pixels (padrão: 300) */
  @Input() maxChartSize: number = 800;

  segments: any[] = [];
  totalValue: number = 0;
  readonly radius = 15.91549430918954;
  readonly viewBox = '0 0 42 42';

  /** Calcula se deve usar o layout de grid na legenda */
  get isGridLayout(): boolean {
    return this.data && this.data.length > 4;
  }

  /** * Calcula o tamanho final em pixels (ex: '150px').
   * Usa a 'chartHeight', mas nunca excede a 'maxHeight'.
   */
  get finalSize(): string {
    // Math.min(90, 500) será sempre 90!
    const size = Math.min(this.chartHeight, this.maxChartSize);
    return `${size}px`;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['data']) {
      this.calculateSegments();
    }
  }

  private calculateSegments() {
    if (!this.data || !Array.isArray(this.data)) {
      this.segments = [];
      this.totalValue = 0;
      return;
    }


    this.totalValue = this.data.reduce((acc, curr) => acc + (curr.value || 0), 0);
    let accumulatedPercentage = 0;

    this.segments = this.data.map(item => {
      const rawPercentage = this.totalValue > 0 ? (item.value / this.totalValue) * 100 : 0;
      const percentage = Math.round(rawPercentage * 100) / 100;

      const segmentData = {
        ...item,
        strokeDasharray: `${percentage} ${100 - percentage}`,
        strokeDashoffset: 100 - accumulatedPercentage + 25
      };

      accumulatedPercentage += percentage;
      return segmentData;
    });
  }

  trackByIndex(index: number): number {
    return index;
  }
}