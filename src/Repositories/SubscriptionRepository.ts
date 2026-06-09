// Implementacion concreta del repositorio de suscripciones (sobre el Singleton).

import { DatabaseConnection } from "../Config/DatabaseConnection";
import { Subscription } from "../Models/Subscription";
import { ISubscriptionRepository } from "./ISubscriptionRepository";

export class SubscriptionRepository implements ISubscriptionRepository {
  private readonly db = DatabaseConnection.getInstance();

  crear(subscription: Subscription): Subscription {
    this.db.subscriptions.set(subscription.id, subscription);
    return subscription;
  }

  buscarPorId(id: string): Subscription | undefined {
    return this.db.subscriptions.get(id);
  }

  buscarPorUsuario(userId: string): Subscription[] {
    return [...this.db.subscriptions.values()].filter((s) => s.userId === userId);
  }

  listar(): Subscription[] {
    return [...this.db.subscriptions.values()];
  }

  actualizar(subscription: Subscription): void {
    this.db.subscriptions.set(subscription.id, subscription);
  }

  eliminar(id: string): void {
    this.db.subscriptions.delete(id);
  }
}
