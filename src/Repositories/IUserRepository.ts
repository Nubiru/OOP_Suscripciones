// PATRON REPOSITORY (abstraccion de acceso a datos) + ISP.
// Interfaz especifica para la entidad User. La logica de negocio depende de
// esta abstraccion, no de como se guardan realmente los datos.

import { User } from "../Models/User";

export interface IUserRepository {
  crear(user: User): User;
  buscarPorId(id: string): User | undefined;
  listar(): User[];
  actualizar(user: User): void;
  eliminar(id: string): void;
}
