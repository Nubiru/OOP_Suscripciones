import { IPaymentProcessor } from "./IPaymentProcessor";

export class CreditCardProcessor implements IPaymentProcessor {
  readonly nombre = "Tarjeta de Credito";

  procesar(monto: number): boolean {
    console.log(`  [Pago] Cargando $${monto.toFixed(2)} a la tarjeta de credito...`);
    return true; // simulacion: siempre aprobado
  }
}
