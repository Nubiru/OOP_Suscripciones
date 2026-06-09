// Implementacion concreta del repositorio de usuarios.
// Interactua con la base de datos en memoria (el Singleton), aislando la
// logica de negocio de los detalles de almacenamiento.

import { DatabaseConnection } from "../Config/DatabaseConnection";
import { User } from "../Models/User";
import { IUserRepository } from "./IUserRepository";

export class UserRepository implements IUserRepository {
  private readonly db = DatabaseConnection.getInstance();

  crear(user: User): User {
    this.db.users.set(user.id, user);
    return user;
  }

  buscarPorId(id: string): User | undefined {
    return this.db.users.get(id);
  }

  listar(): User[] {
    return [...this.db.users.values()];
  }

  actualizar(user: User): void {
    this.db.users.set(user.id, user);
  }

  eliminar(id: string): void {
    this.db.users.delete(id);
  }
}
