// =============================================================================
// PUNTO DE ENTRADA / PRUEBA DE CONCEPTO
//
// Simula un contenedor de Inyeccion de Dependencias (IoC): aqui se construyen
// y se "cablean" todas las piezas, y luego se ejecuta un flujo completo que
// demuestra los 5 patrones trabajando juntos:
//   Singleton · Factory Method · Repository · Observer · MVC
// =============================================================================

import { DatabaseConnection } from "./Config/DatabaseConnection";
import { UserRepository } from "./Repositories/UserRepository";
import { SubscriptionRepository } from "./Repositories/SubscriptionRepository";
import { InvoiceRepository } from "./Repositories/InvoiceRepository";
import { CreditCardProcessor } from "./Services/CreditCardProcessor";
import { CryptoProcessor } from "./Services/CryptoProcessor";
import { PaymentService } from "./Services/PaymentService";
import { UserService } from "./Services/UserService";
import { SubscriptionService } from "./Services/SubscriptionService";
import { EmailNotificationObserver } from "./Observers/EmailNotificationObserver";
import { MetricsServiceObserver } from "./Observers/MetricsServiceObserver";
import { AccessControlObserver } from "./Observers/AccessControlObserver";
import { IPaymentObserver } from "./Observers/IObserver";
import { ConsoleView } from "./Views/ConsoleView";
import { UserController } from "./Controllers/UserController";
import { SubscriptionController } from "./Controllers/SubscriptionController";

function main(): void {
  const view = new ConsoleView();
  view.seccion("ARRANQUE: composicion de dependencias (simulacion de IoC)");

  // 1) SINGLETON: la base de datos en memoria. Dos llamadas, una sola instancia.
  const db = DatabaseConnection.getInstance();
  const db2 = DatabaseConnection.getInstance();
  view.info(`Singleton verificado: getInstance() devuelve la misma instancia -> ${db === db2}`);

  // 2) REPOSITORY: acceso a datos sobre el Singleton.
  const userRepo = new UserRepository();
  const subRepo = new SubscriptionRepository();
  const invoiceRepo = new InvoiceRepository();

  // 3) OBSERVER: los tres observadores que reaccionan a un pago exitoso.
  const emailObs = new EmailNotificationObserver();
  const metricsObs = new MetricsServiceObserver();
  const accessObs = new AccessControlObserver(userRepo);
  const observadores: IPaymentObserver[] = [emailObs, metricsObs, accessObs];

  // 4) Servicios de negocio.
  const userService = new UserService(userRepo);
  const subService = new SubscriptionService(subRepo);

  // 5) PaymentService (Subject) con procesador inyectado (DIP). Se suscriben observers.
  const paymentTarjeta = new PaymentService(new CreditCardProcessor(), invoiceRepo);
  observadores.forEach((o) => paymentTarjeta.suscribir(o));

  // 6) CONTROLLERS (MVC) — coordinan servicios y vista.
  const userController = new UserController(userService, view);
  const subController = new SubscriptionController(subService, paymentTarjeta, userService, view);

  // --- FLUJO 1: Ana, plan Premium, paga con tarjeta, prefiere Email ---
  view.seccion("FLUJO 1: Registro -> Suscripcion (Factory) -> Pago (tarjeta) -> Observer");
  const ana = userController.registrar("Ana Garcia", "ana@mail.com", "+34600111222", "email");
  const subAna = subController.suscribir(ana.id, "premium");
  subController.pagar(ana.id, subAna.id);

  // --- FLUJO 2: Beto, mismo flujo pero canal SMS (Factory elige otro notificador) ---
  view.seccion("FLUJO 2: Otro usuario con canal SMS (mismos observers)");
  const beto = userController.registrar("Beto Ruiz", "beto@mail.com", "+34600333444", "sms");
  const subBeto = subController.suscribir(beto.id, "premium");
  subController.pagar(beto.id, subBeto.id);

  // --- FLUJO 3: OCP — metodo de pago NUEVO (Cripto) sin tocar PaymentService ---
  view.seccion("FLUJO 3: OCP — pago con Criptomonedas, canal Push");
  const paymentCripto = new PaymentService(new CryptoProcessor(), invoiceRepo);
  observadores.forEach((o) => paymentCripto.suscribir(o));
  const subControllerCripto = new SubscriptionController(
    subService,
    paymentCripto,
    userService,
    view,
  );
  const caro = userController.registrar("Caro Diaz", "caro@mail.com", "+34600555666", "push");
  const subCaro = subControllerCripto.suscribir(caro.id, "premium");
  subControllerCripto.pagar(caro.id, subCaro.id);

  // --- ESTADO FINAL (todo persistido en el Singleton) ---
  view.seccion("ESTADO FINAL (persistido en el Singleton)");
  for (const u of userRepo.listar()) {
    view.estadoUsuario(u, invoiceRepo.buscarPorUsuario(u.id));
  }
  view.info(
    `\nMetricas globales: $${metricsObs.ingresos.toFixed(2)} en ${metricsObs.cantidadPagos} pagos.`,
  );
  view.info(`Facturas totales en DB: ${invoiceRepo.listar().length}`);
  view.info(`Suscripciones totales en DB: ${subRepo.listar().length}`);
}

main();
