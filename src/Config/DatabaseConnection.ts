// PATRON SINGLETON (Creacional)
//
// Mision: garantizar UNA sola instancia de la "base de datos" en todo el ciclo
// de vida de la aplicacion, con un punto de acceso global. Aqui simulamos la
// persistencia en memoria con Maps (diccionarios).
//
// El constructor es privado: nadie puede hacer `new DatabaseConnection()`.
// La unica forma de obtenerla es DatabaseConnection.getInstance().

import { User } from "../Models/User";
import { Subscription } from "../Models/Subscription";
import { Invoice } from "../Models/Invoice";

export class DatabaseConnection {
  private static instance: DatabaseConnection | null = null;

  // "Tablas" en memoria.
  public readonly users = new Map<string, User>();
  public readonly subscriptions = new Map<string, Subscription>();
  public readonly invoices = new Map<string, Invoice>();

  private constructor() {
    console.log("[DB] Conexion unica inicializada (Singleton).");
  }

  static getInstance(): DatabaseConnection {
    if (DatabaseConnection.instance === null) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }
}
