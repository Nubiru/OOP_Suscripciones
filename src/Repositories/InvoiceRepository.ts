// Implementacion concreta del repositorio de facturas (sobre el Singleton).

import { DatabaseConnection } from "../Config/DatabaseConnection";
import { Invoice } from "../Models/Invoice";
import { IInvoiceRepository } from "./IInvoiceRepository";

export class InvoiceRepository implements IInvoiceRepository {
  private readonly db = DatabaseConnection.getInstance();

  crear(invoice: Invoice): Invoice {
    this.db.invoices.set(invoice.id, invoice);
    return invoice;
  }

  buscarPorUsuario(userId: string): Invoice[] {
    return [...this.db.invoices.values()].filter((i) => i.userId === userId);
  }

  listar(): Invoice[] {
    return [...this.db.invoices.values()];
  }
}
