// OCP en accion: un metodo de pago NUEVO (Criptomonedas) se agrega creando esta
// clase, sin modificar PaymentService ni el resto del sistema.

import { IPaymentProcessor } from "./IPaymentProcessor";

export class CryptoProcessor implements IPaymentProcessor {
  readonly nombre = "Criptomonedas";

  procesar(monto: number): boolean {
    console.log(`  [Pago] Enviando $${monto.toFixed(2)} en cripto a la wallet...`);
    return true; // simulacion: siempre aprobado
  }
}
