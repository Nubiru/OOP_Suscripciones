// MODELO: factura generada tras un pago exitoso.

export class Invoice {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly subscriptionId: string,
    public readonly monto: number,
    public readonly fecha: string,
  ) {}
}
