// VISTA (MVC): responsable unica de la presentacion por consola.
// No contiene logica de negocio; solo formatea y muestra.

import { User } from "../Models/User";
import { Subscription } from "../Models/Subscription";
import { Invoice } from "../Models/Invoice";

export class ConsoleView {
  seccion(titulo: string): void {
    console.log("\n" + "=".repeat(60));
    console.log(`  ${titulo}`);
    console.log("=".repeat(60));
  }

  info(mensaje: string): void {
    console.log(mensaje);
  }

  usuarioRegistrado(user: User): void {
    console.log(
      `[View] Usuario registrado: ${user.name} (${user.id}) · canal: ${user.preferredChannel}`,
    );
  }

  suscripcionCreada(sub: Subscription): void {
    console.log(
      `[View] Suscripcion ${sub.id} creada para ${sub.userId}: plan ${sub.plan.nombre} ($${sub.plan.precioMensual}/mes) · estado: ${sub.status}`,
    );
    console.log(`        Beneficios: ${sub.plan.beneficios().join(", ")}`);
  }

  pagoProcesado(invoice: Invoice, sub: Subscription): void {
    console.log(
      `[View] Pago confirmado. Factura ${invoice.id} por $${invoice.monto} · suscripcion ahora: ${sub.status}`,
    );
  }

  estadoUsuario(user: User, facturas: Invoice[]): void {
    console.log(
      `[View] ${user.name} -> acceso premium: ${user.hasPremiumAccess ? "SI" : "NO"} · facturas: ${facturas.length}`,
    );
  }
}
