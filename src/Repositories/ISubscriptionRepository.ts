// PATRON REPOSITORY + ISP. Interfaz especifica para Subscription.

import { Subscription } from "../Models/Subscription";

export interface ISubscriptionRepository {
  crear(subscription: Subscription): Subscription;
  buscarPorId(id: string): Subscription | undefined;
  buscarPorUsuario(userId: string): Subscription[];
  listar(): Subscription[];
  actualizar(subscription: Subscription): void;
  eliminar(id: string): void;
}
