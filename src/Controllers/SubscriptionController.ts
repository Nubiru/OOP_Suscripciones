// CONTROLADOR (MVC): coordina el alta de suscripcion y el procesamiento de pago.
// Orquesta los servicios (suscripcion, pago, usuario) y delega la salida a la vista.

import { SubscriptionService } from "../Services/SubscriptionService";
import { PaymentService } from "../Services/PaymentService";
import { UserService } from "../Services/UserService";
import { ConsoleView } from "../Views/ConsoleView";
import { Subscription } from "../Models/Subscription";
import { Invoice } from "../Models/Invoice";
import { PlanType } from "../Factories/PlanFactory";

export class SubscriptionController {
  constructor(
    private readonly subscriptionService: SubscriptionService,
    private readonly paymentService: PaymentService,
    private readonly userService: UserService,
    private readonly view: ConsoleView,
  ) {}

  suscribir(userId: string, tipoPlan: PlanType): Subscription {
    const sub = this.subscriptionService.suscribir(userId, tipoPlan);
    this.view.suscripcionCreada(sub);
    return sub;
  }

  pagar(userId: string, subscriptionId: string): Invoice {
    const user = this.userService.obtener(userId);
    const sub = this.subscriptionService.obtener(subscriptionId);
    const invoice = this.paymentService.procesarPago(user, sub);
    this.view.pagoProcesado(invoice, sub);
    return invoice;
  }
}
