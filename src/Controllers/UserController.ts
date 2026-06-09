// CONTROLADOR (MVC): recibe la entrada de la vista, coordina el servicio de
// negocio y devuelve la respuesta a la vista. No accede a datos directamente.

import { UserService } from "../Services/UserService";
import { ConsoleView } from "../Views/ConsoleView";
import { User, NotificationChannel } from "../Models/User";

export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly view: ConsoleView,
  ) {}

  registrar(
    name: string,
    email: string,
    phone: string,
    canal: NotificationChannel,
  ): User {
    const user = this.userService.registrar(name, email, phone, canal);
    this.view.usuarioRegistrado(user);
    return user;
  }
}
