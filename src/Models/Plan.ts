// MODELO: jerarquia de planes de suscripcion.
//
// LSP (Liskov): cualquier subclase de Plan (FreePlan, PremiumPlan, o una futura
// EnterprisePlan) puede usarse donde se espera un Plan sin romper el sistema.
// Todas respetan el mismo contrato: tienen nombre, precio y una lista de beneficios.

export abstract class Plan {
  constructor(
    public readonly nombre: string,
    public readonly precioMensual: number,
  ) {}

  abstract beneficios(): string[];
}

export class FreePlan extends Plan {
  constructor() {
    super("Free", 0);
  }

  beneficios(): string[] {
    return ["Acceso basico", "1 dispositivo", "Con publicidad"];
  }
}

export class PremiumPlan extends Plan {
  constructor() {
    super("Premium", 9.99);
  }

  beneficios(): string[] {
    return ["Acceso completo", "Dispositivos ilimitados", "Sin publicidad", "Soporte prioritario"];
  }
}
