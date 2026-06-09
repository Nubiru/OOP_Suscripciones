// Logica de negocio de suscripciones. Crea suscripciones usando la PlanFactory
// y persiste mediante la abstraccion ISubscriptionRepository (DIP).

import { ISubscriptionRepository } from "../Repositories/ISubscriptionRepository";
import { Subscription } from "../Models/Subscription";
import { PlanFactory, PlanType } from "../Factories/PlanFactory";
import { generarId } from "../Config/Id";

export class SubscriptionService {
  constructor(private readonly subRepo: ISubscriptionRepository) {}

  suscribir(userId: string, tipoPlan: PlanType): Subscription {
    const plan = PlanFactory.crear(tipoPlan); // Factory: el servicio no hace `new`
    const subscription = new Subscription(generarId("SUB"), userId, plan);
    return this.subRepo.crear(subscription);
  }

  obtener(id: string): Subscription {
    const sub = this.subRepo.buscarPorId(id);
    if (!sub) {
      throw new Error(`Suscripcion no encontrada: ${id}`);
    }
    return sub;
  }
}
