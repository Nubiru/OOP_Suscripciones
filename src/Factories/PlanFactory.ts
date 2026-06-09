// FACTORY de planes: crea el tipo de plan correcto a partir de un identificador.
// Complementa al Factory Method de notificaciones (la consigna admite usar
// Factory para "Tipos de Planes de Suscripcion").
//
// LSP: todos los productos devueltos son un Plan y son intercambiables.
// OCP: sumar un EnterprisePlan es crear la clase + un case, sin tocar clientes.

import { Plan, FreePlan, PremiumPlan } from "../Models/Plan";

export type PlanType = "free" | "premium";

export class PlanFactory {
  static crear(tipo: PlanType): Plan {
    switch (tipo) {
      case "free":
        return new FreePlan();
      case "premium":
        return new PremiumPlan();
      default:
        throw new Error(`Tipo de plan no soportado: ${tipo}`);
    }
  }
}
