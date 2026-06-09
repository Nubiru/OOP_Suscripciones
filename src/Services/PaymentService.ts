// SUJETO del patron Observer + nucleo del ejercicio.
//
// PaymentService procesa el pago y, al completarse con exito, NOTIFICA a todos
// sus observadores. No sabe que hacen ellos (enviar factura, metricas, accesos):
// solo dispara el evento. Esto lo desacopla de las acciones posteriores.
//
// DIP: recibe el procesador de pago y el repositorio de facturas como
// abstracciones inyectadas por constructor.

import { IPaymentSubject, IPaymentObserver, PaymentEvent } from "../Observers/IObserver";
import { IPaymentProcessor } from "./IPaymentProcessor";
import { IInvoiceRepository } from "../Repositories/IInvoiceRepository";
import { User } from "../Models/User";
import { Subscription } from "../Models/Subscription";
import { Invoice } from "../Models/Invoice";
import { generarId } from "../Config/Id";

export class PaymentService implements IPaymentSubject {
  private observadores: IPaymentObserver[] = [];

  constructor(
    private readonly procesador: IPaymentProcessor,
    private readonly invoiceRepo: IInvoiceRepository,
  ) {}

  // --- Gestion de observadores ---
  suscribir(observador: IPaymentObserver): void {
    this.observadores.push(observador);
  }

  desuscribir(observador: IPaymentObserver): void {
    this.observadores = this.observadores.filter((o) => o !== observador);
  }

  notificar(evento: PaymentEvent): void {
    for (const observador of this.observadores) {
      observador.actualizar(evento);
    }
  }

  // --- Core: procesar pago y disparar la cadena de eventos ---
  procesarPago(user: User, subscription: Subscription): Invoice {
    const monto = subscription.plan.precioMensual;
    console.log(`[PaymentService] Procesando pago de ${user.name} via ${this.procesador.nombre}.`);

    const aprobado = this.procesador.procesar(monto);
    if (!aprobado) {
      throw new Error("El pago fue rechazado por el procesador.");
    }

    subscription.activar();

    const invoice = new Invoice(
      generarId("INV"),
      user.id,
      subscription.id,
      monto,
      new Date().toISOString(),
    );
    this.invoiceRepo.crear(invoice);

    // Se dispara el Observer: factura, metricas y accesos, en cadena.
    console.log("[PaymentService] Pago OK. Notificando observadores:");
    this.notificar({ user, subscription, invoice });

    return invoice;
  }
}
