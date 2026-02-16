import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-content-panel',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './content-panel.component.html',
  styleUrls: ['./content-panel.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContentPanelComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() icon: string = '';
  @Input() actionLabel: string = '';
  @Input() actionIcon: string = 'arrow_forward';

  @Input() isLoading: boolean = false;
  @Input() hasError: boolean = false; // NOVO: Controla o ecrã de erro
  @Input() showSeparator: boolean = false;

  @Output() actionClick = new EventEmitter<void>();
  @Output() retryClick = new EventEmitter<void>(); // NOVO: Evento para recarregar
}