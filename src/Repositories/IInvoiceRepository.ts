// PATRON REPOSITORY + ISP. Interfaz especifica para Invoice.

import { Invoice } from "../Models/Invoice";

export interface IInvoiceRepository {
  crear(invoice: Invoice): Invoice;
  buscarPorUsuario(userId: string): Invoice[];
  listar(): Invoice[];
}
