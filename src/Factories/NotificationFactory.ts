// PATRON FACTORY METHOD (Creacional)
//
// Mision: a partir de la preferencia del usuario, instanciar dinamicamente el
// canal de notificacion correcto SIN que el cliente conozca las clases concretas
// ni la logica de creacion.
//
// OCP: agregar un canal nuevo (ej. WhatsApp) es crear una clase WhatsAppNotifier
// y agregar un case aqui; el codigo cliente (los Observers) no cambia.

import { NotificationChannel } from "../Models/User";
import { INotifier } from "./INotifier";
import { EmailNotifier } from "./EmailNotifier";
import { SmsNotifier } from "./SmsNotifier";
import { PushNotifier } from "./PushNotifier";

export class NotificationFactory {
  static crear(canal: NotificationChannel): INotifier {
    switch (canal) {
      case "email":
        return new EmailNotifier();
      case "sms":
        return new SmsNotifier();
      case "push":
        return new PushNotifier();
      default:
        // Exhaustividad: si se agrega un canal al tipo y se olvida aqui,
        // TypeScript marca error en tiempo de compilacion.
        throw new Error(`Canal de notificacion no soportado: ${canal}`);
    }
  }
}
