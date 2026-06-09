// Producto abstracto de la fabrica de notificaciones (ISP: interfaz minima).
// Cualquier canal (Email, SMS, Push) implementa este contrato.

export interface INotifier {
  readonly canal: string;
  enviar(destino: string, mensaje: string): void;
}
