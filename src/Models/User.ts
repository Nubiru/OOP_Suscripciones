// MODELO: entidad pura de datos. Sin logica de negocio (SRP).
// Representa a un usuario del sistema de suscripciones.

// Canal preferido por el usuario para recibir notificaciones.
export type NotificationChannel = "email" | "sms" | "push";

export class User {
  // Se activa cuando el usuario paga una suscripcion (lo hace el AccessControlObserver).
  public hasPremiumAccess = false;

  constructor(
    public readonly id: string,
    public name: string,
    public email: string,
    public phone: string,
    public preferredChannel: NotificationChannel,
  ) {}
}
