export interface MetricItem {
    label: string;          // Ex: 'Leads executadas'
    subLabel?: string;      // Ex: '(Atendimento presencial)' -> NOVO CAMPO
    value: string | number; // Ex: '3h' ou 15
    infoText?: string;
    source?: string;
}