import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

// Componentes
import { ContentPanelComponent } from './components/content-panel/content-panel.component';
import { DonutChartComponent } from './components/donut-chart/donut-chart.component';
import { StackedBarComponent } from './components/stacked-bar/stacked-bar.component';
import { DailySummaryComponent } from './components/daily-summary/daily-summary.component';
import { AlertsPanelComponent } from './components/alerts-panel/alerts-panel.component';

// Models
import { ChartSegment } from './components/donut-chart/donut-chart.model';
import { BarSegment } from './components/stacked-bar/stacked-bar.model';
import { MetricItem } from './components/daily-summary/daily-summary.model';
import { AlertItem } from './components/alerts-panel/alerts-panel.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatIconModule,
    ContentPanelComponent,
    DonutChartComponent,
    StackedBarComponent,
    DailySummaryComponent, // IMPORTANTE: Adicionado aos imports!
    AlertsPanelComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {

  isLoading: WritableSignal<boolean> = signal(true);
  hasApiError: WritableSignal<boolean> = signal(false); // NOVO: Controla o erro

  readonly today = `Hoje, ${new Date().toLocaleDateString('pt-PT')}`;
  readonly userName = 'Manuela'; // NOVO: Nome do utilizador

  // NOVO: Dados do Resumo Diário com os Tooltips
  readonly resumoMetrics: MetricItem[] = [
    { label: 'Tempo de atendimento', value: '3h', infoText: 'Total de tempo despendido em atendimento presencial', source: 'Histórico de interações' },
    { label: 'Interações', value: '11', infoText: 'Número de atendimentos presenciais.', source: 'Histórico de interações' },
    { label: 'Pedidos fechados', value: '15', source: 'Resolve' },
    { label: 'Oportunidades executadas', subLabel: '(Atendimento presencial)', value: '16', source: 'Histórico de interações' }
  ];

  readonly chartComercial: ChartSegment[] = [
    { label: 'Select', value: 2, color: '#D32F2F' },
    { label: 'Mass Market', value: 2, color: '#B71C1C' },
    { label: 'Negócios', value: 1, color: '#8E24AA' },
    { label: 'Não cliente', value: 1, color: '#90A4AE' }
  ];

  readonly chartTransacional: ChartSegment[] = [
    { label: 'Particulares', value: 2, color: '#1E88E5' },
    { label: 'Empresas', value: 2, color: '#00ACC1' },
    { label: 'Não cliente', value: 1, color: '#004D40' }
  ];

  readonly dadosOportunidades: ChartSegment[] = [
    { label: 'Compromissos', value: 6, color: '#d32f2f' },
    { label: 'Complementares', value: 1, color: '#90a4ae' },
    { label: 'Agendamentos', value: 4, color: '#4dd0e1' },
    { label: 'Potenciais', value: 1, color: '#fdd835' },
    { label: 'Prioritárias', value: 3, color: '#880e4f' },
    { label: 'Espontâneas', value: 1, color: '#81c784' }
  ];

  readonly pedidosData: BarSegment[] = [
    { label: 'SLA ultrapassado', value: 2, color: '#D32F2F' },
    { label: 'Dentro do SLA', value: 13, color: '#4DD0E1' }
  ];

  readonly meusAlertas: AlertItem[] = [
    { id: 1, label: 'Pedidos em risco de atraso', count: 4, priority: 'critical' },
    { id: 2, label: 'Pedidos em atraso', count: 0, priority: 'normal' }
  ];

  ngOnInit() {
    // Simula API a carregar, depois falha para mostrar o Print 5
    setTimeout(() => {
      this.isLoading.set(false);
      this.hasApiError.set(true); // Descomenta isto para veres o estado de erro
    }, 2000);
  }

  // NOVO: Função para o botão "Atualizar dados"
  handleRetry() {
    this.isLoading.set(true);
    this.hasApiError.set(false);

    // Simula sucesso na segunda tentativa
    setTimeout(() => {
      this.isLoading.set(false);
    }, 2000);
  }

  handleAction(context: string) {
    console.log(`Ação clicada: ${context}`);
  }
}