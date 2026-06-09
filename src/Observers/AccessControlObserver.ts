// OBSERVADOR 3: activa los accesos premium del usuario tras el pago.
//
// Depende de la ABSTRACCION IUserRepository (DIP): recibe el repositorio por
// constructor para persistir el cambio de estado del usuario.

import { IPaymentObserver, PaymentEvent } from "./IObserver";
import { IUserRepository } from "../Repositories/IUserRepository";

export class AccessControlObserver implements IPaymentObserver {
  constructor(private readonly userRepo: IUserRepository) {}

  actualizar(evento: PaymentEvent): void {
    const user = evento.user;
    user.hasPremiumAccess = true;
    this.userRepo.actualizar(user);
    console.log(`  [Accesos] Acceso premium ACTIVADO para ${user.name}.`);
  }
}
