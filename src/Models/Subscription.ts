// MODELO: suscripcion de un usuario a un plan.

import { Plan } from "./Plan";

export type SubscriptionStatus = "pendiente" | "activa" | "cancelada";

export class Subscription {
  public status: SubscriptionStatus = "pendiente";

  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly plan: Plan,
  ) {}

  activar(): void {
    this.status = "activa";
  }

  cancelar(): void {
    this.status = "cancelada";
  }
}
