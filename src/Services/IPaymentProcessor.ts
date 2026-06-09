// Abstraccion de procesador de pagos (DIP + OCP + ISP).
// PaymentService depende de esta interfaz, no de un metodo de pago concreto.

export interface IPaymentProcessor {
  readonly nombre: string;
  procesar(monto: number): boolean;
}
