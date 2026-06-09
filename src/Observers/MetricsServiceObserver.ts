// OBSERVADOR 2: actualiza las metricas de ingresos.
// Lleva su propio estado acumulado; cada pago suma a los ingresos totales.

import { IPaymentObserver, PaymentEvent } from "./IObserver";

export class MetricsServiceObserver implements IPaymentObserver {
  private ingresosTotales = 0;
  private pagosProcesados = 0;

  actualizar(evento: PaymentEvent): void {
    this.ingresosTotales += evento.invoice.monto;
    this.pagosProcesados += 1;
    console.log(
      `  [Metricas] Ingresos totales: $${this.ingresosTotales.toFixed(2)} en ${this.pagosProcesados} pago(s).`,
    );
  }

  get ingresos(): number {
    return this.ingresosTotales;
  }

  get cantidadPagos(): number {
    return this.pagosProcesados;
  }
}
