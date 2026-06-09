// Logica de negocio de usuarios. Depende de la abstraccion IUserRepository (DIP).
// SRP: solo se ocupa de las reglas de negocio de usuarios, no de datos ni de flujo.

import { IUserRepository } from "../Repositories/IUserRepository";
import { User, NotificationChannel } from "../Models/User";
import { generarId } from "../Config/Id";

export class UserService {
  constructor(private readonly userRepo: IUserRepository) {}

  registrar(
    name: string,
    email: string,
    phone: string,
    canal: NotificationChannel,
  ): User {
    const user = new User(generarId("USR"), name, email, phone, canal);
    return this.userRepo.crear(user);
  }

  obtener(id: string): User {
    const user = this.userRepo.buscarPorId(id);
    if (!user) {
      throw new Error(`Usuario no encontrado: ${id}`);
    }
    return user;
  }
}
