# Sistema de Gestión de Suscripciones y Facturación Premium

**Alumno:** Gabriel Osemberg
**Lenguaje:** TypeScript · **Control de versiones:** GitHub

Backend de consola que gestiona **usuarios, planes de suscripción y pagos
automáticos**, construido con una arquitectura limpia y desacoplada aplicando
**principios SOLID** y **cinco patrones de diseño**: Singleton, Factory Method,
Repository, Observer y MVC.

---

## Cómo ejecutarlo

```bash
npm install
npm start      # ejecuta src/main.ts (la prueba de concepto)
```

`main.ts` simula un contenedor de Inyección de Dependencias (IoC): construye y
cablea todas las piezas y corre un flujo completo automáticamente. No requiere
entrada del usuario.

> Verificación de tipos: `npx tsc --noEmit`

---

## Patrones implementados

| Patrón | Tipo | Rol en el sistema | Archivos |
|--------|------|-------------------|----------|
| **Singleton** | Creacional | `DatabaseConnection`: una única instancia de la "BD" en memoria, con punto de acceso global. Constructor privado + `getInstance()`. | [`Config/DatabaseConnection.ts`](src/Config/DatabaseConnection.ts) |
| **Factory Method** | Creacional | `NotificationFactory` instancia el canal correcto (Email/SMS/Push) según la preferencia del usuario, sin que el cliente conozca las clases concretas. (También `PlanFactory` para los tipos de plan.) | [`Factories/`](src/Factories) |
| **Repository** | Estructural | `IUserRepository`, `ISubscriptionRepository`, `IInvoiceRepository` abstraen el acceso a datos; las implementaciones hablan con el Singleton. | [`Repositories/`](src/Repositories) |
| **Observer** | Comportamiento | `PaymentService` es el **Sujeto**; al completarse un pago notifica a `EmailNotificationObserver`, `MetricsServiceObserver` y `AccessControlObserver`. | [`Observers/`](src/Observers), [`Services/PaymentService.ts`](src/Services/PaymentService.ts) |
| **MVC** | Arquitectónico | **Model** (entidades puras), **Controller** (coordina servicios), **View** (CLI). | [`Models/`](src/Models), [`Controllers/`](src/Controllers), [`Views/`](src/Views) |

Diagrama de clases y de secuencia: **[`docs/diagrama-clases.md`](docs/diagrama-clases.md)**.

---

## Flujo de usuario (historias implementadas)

1. **Registro:** el `UserController` recibe la petición, invoca al `UserService`,
   que usa el `UserRepository`; el Singleton asegura la persistencia.
2. **Suscripción a un plan:** el usuario elige un plan creado mediante la
   `PlanFactory`; el `SubscriptionController` procesa el alta.
3. **Procesamiento de pago (el core):** el `PaymentService` procesa la
   transacción con un `IPaymentProcessor` inyectado. Al completarse, se dispara
   el **Observer** y, en cadena:
   - se genera la **factura**,
   - se envía la **notificación** (vía Factory según el canal del usuario),
   - se **activan los accesos premium**.

La salida del demo recorre tres flujos: pago con tarjeta (Email), pago con
tarjeta (SMS) y pago con **Criptomonedas** (Push) — este último demuestra OCP:
un método de pago nuevo sin tocar `PaymentService`.

---

## Cumplimiento SOLID

| Principio | Cómo se cumple |
|-----------|----------------|
| **S** — Responsabilidad Única | Cada clase hace una sola cosa: el controlador coordina, el repositorio persiste, el servicio aplica lógica, los modelos solo son datos. |
| **O** — Abierto/Cerrado | Agregar un método de pago (`CryptoProcessor`) o un canal/plan es **crear una clase nueva**, sin modificar las existentes. |
| **L** — Sustitución de Liskov | `FreePlan` y `PremiumPlan` son intercambiables donde se espera un `Plan`; cualquier `IPaymentProcessor` o `INotifier` sustituye a otro sin romper nada. |
| **I** — Segregación de Interfaces | Interfaces específicas y pequeñas: `INotifier`, `IPaymentProcessor`, un repositorio por entidad, `IPaymentObserver`/`IPaymentSubject`. |
| **D** — Inversión de Dependencias | Servicios y controladores dependen de **abstracciones** inyectadas por constructor (repos, procesador, observers), nunca de clases concretas. |

---

## Estructura del proyecto

```
OOP_Suscripciones/
├── src/
│   ├── Models/          User, Plan (+Free/Premium), Subscription, Invoice
│   ├── Views/           ConsoleView (CLI)
│   ├── Controllers/     UserController, SubscriptionController
│   ├── Repositories/    Interfaces + implementaciones (Repository)
│   ├── Services/        UserService, SubscriptionService, PaymentService (Subject),
│   │                    IPaymentProcessor + CreditCard/Crypto
│   ├── Factories/       INotifier + Email/SMS/Push, NotificationFactory, PlanFactory
│   ├── Observers/       IObserver, Email/Metrics/AccessControl observers
│   ├── Config/          DatabaseConnection (Singleton), Id (generador)
│   └── main.ts          Prueba de concepto (composición IoC + flujo completo)
├── docs/
│   └── diagrama-clases.md   Diagrama UML (Mermaid)
├── package.json
├── tsconfig.json        (strict: true)
└── README.md
```
