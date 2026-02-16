export type AlertPriority = 'critical' | 'normal' | 'info';

export interface AlertItem {
    id: string | number;
    label: string;       // Ex: 'Pedidos em risco de atraso'
    count: number;       // Ex: 4
    priority: AlertPriority;
}