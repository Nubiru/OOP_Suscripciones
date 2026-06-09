// OBSERVADOR 1: envia la factura al usuario.
//
// Aqui se enlazan Observer + Factory Method: el observador no sabe que canal
// usar; le pide a la NotificationFactory el notificador segun la preferencia
// del usuario. Asi soporta Email/SMS/Push sin condicionales propios.

import { IPaymentObserver, PaymentEvent } from "./IObserver";
import { NotificationFactory } from "../Factories/NotificationFactory";

export class EmailNotificationObserver implements IPaymentObserver {
  actualizar(evento: PaymentEvent): void {
    const { user, invoice, subscription } = evento;
    const notifier = NotificationFactory.crear(user.preferredChannel);

    // El destino depende del canal elegido.
    const destino =
      user.preferredChannel === "sms"
        ? user.phone
        : user.preferredChannel === "push"
          ? user.id
          : user.email;

    notifier.enviar(
      destino,
      `Factura ${invoice.id}: $${invoice.monto} por el plan ${subscription.plan.nombre}. Gracias por tu pago!`,
    );
  }
}
