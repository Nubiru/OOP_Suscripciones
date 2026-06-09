// PATRON OBSERVER (Comportamiento) — contratos.
//
// El evento que viaja del Sujeto (PaymentService) a los Observadores cuando un
// pago se completa con exito.

import { User } from "../Models/User";
import { Subscription } from "../Models/Subscription";
import { Invoice } from "../Models/Invoice";

export interface PaymentEvent {
  readonly user: User;
  readonly subscription: Subscription;
  readonly invoice: Invoice;
}

// Observador: reacciona a un pago exitoso.
export interface IPaymentObserver {
  actualizar(evento: PaymentEvent): void;
}

// Sujeto: mantiene la lista de observadores y los notifica.
export interface IPaymentSubject {
  suscribir(observador: IPaymentObserver): void;
  desuscribir(observador: IPaymentObserver): void;
  notificar(evento: PaymentEvent): void;
}
