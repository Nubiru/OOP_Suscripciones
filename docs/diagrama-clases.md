# Diagrama de Clases (UML)

Diagrama en [Mermaid](https://mermaid.js.org/) que muestra cómo interactúan los
cinco patrones. Se renderiza automáticamente en GitHub.

```mermaid
classDiagram
    direction LR

    %% ===== MODELS =====
    class User {
        +string id
        +string name
        +string email
        +string phone
        +NotificationChannel preferredChannel
        +bool hasPremiumAccess
    }
    class Plan {
        <<abstract>>
        +string nombre
        +number precioMensual
        +beneficios()* string[]
    }
    class FreePlan
    class PremiumPlan
    class Subscription {
        +string id
        +string userId
        +SubscriptionStatus status
        +activar()
    }
    class Invoice {
        +string id
        +number monto
    }
    Plan <|-- FreePlan
    Plan <|-- PremiumPlan
    Subscription --> Plan : tiene

    %% ===== SINGLETON =====
    class DatabaseConnection {
        <<Singleton>>
        -static instance
        +Map users
        +Map subscriptions
        +Map invoices
        +getInstance()$ DatabaseConnection
    }

    %% ===== REPOSITORY =====
    class IUserRepository {
        <<interface>>
        +crear(User) User
        +buscarPorId(id) User
        +actualizar(User)
    }
    class ISubscriptionRepository {
        <<interface>>
    }
    class IInvoiceRepository {
        <<interface>>
    }
    class UserRepository
    class SubscriptionRepository
    class InvoiceRepository
    IUserRepository <|.. UserRepository
    ISubscriptionRepository <|.. SubscriptionRepository
    IInvoiceRepository <|.. InvoiceRepository
    UserRepository --> DatabaseConnection
    SubscriptionRepository --> DatabaseConnection
    InvoiceRepository --> DatabaseConnection

    %% ===== FACTORY METHOD =====
    class INotifier {
        <<interface>>
        +enviar(destino, mensaje)
    }
    class EmailNotifier
    class SmsNotifier
    class PushNotifier
    class NotificationFactory {
        +crear(canal)$ INotifier
    }
    class PlanFactory {
        +crear(tipo)$ Plan
    }
    INotifier <|.. EmailNotifier
    INotifier <|.. SmsNotifier
    INotifier <|.. PushNotifier
    NotificationFactory ..> INotifier : crea
    PlanFactory ..> Plan : crea

    %% ===== OBSERVER =====
    class IPaymentSubject {
        <<interface>>
        +suscribir(o)
        +notificar(evento)
    }
    class IPaymentObserver {
        <<interface>>
        +actualizar(evento)
    }
    class PaymentService {
        -IPaymentProcessor procesador
        +procesarPago(user, sub) Invoice
    }
    class EmailNotificationObserver
    class MetricsServiceObserver
    class AccessControlObserver
    IPaymentSubject <|.. PaymentService
    IPaymentObserver <|.. EmailNotificationObserver
    IPaymentObserver <|.. MetricsServiceObserver
    IPaymentObserver <|.. AccessControlObserver
    PaymentService o--> IPaymentObserver : notifica
    EmailNotificationObserver ..> NotificationFactory : usa
    AccessControlObserver --> IUserRepository

    %% ===== PAYMENT PROCESSORS (OCP/DIP) =====
    class IPaymentProcessor {
        <<interface>>
        +procesar(monto) bool
    }
    class CreditCardProcessor
    class CryptoProcessor
    IPaymentProcessor <|.. CreditCardProcessor
    IPaymentProcessor <|.. CryptoProcessor
    PaymentService --> IPaymentProcessor

    %% ===== SERVICES =====
    class UserService
    class SubscriptionService
    UserService --> IUserRepository
    SubscriptionService --> ISubscriptionRepository
    SubscriptionService ..> PlanFactory : usa

    %% ===== MVC =====
    class ConsoleView
    class UserController
    class SubscriptionController
    UserController --> UserService
    UserController --> ConsoleView
    SubscriptionController --> SubscriptionService
    SubscriptionController --> PaymentService
    SubscriptionController --> UserService
    SubscriptionController --> ConsoleView
```

## Flujo del pago (el core)

```mermaid
sequenceDiagram
    participant V as Vista (CLI)
    participant C as SubscriptionController
    participant P as PaymentService (Subject)
    participant PP as IPaymentProcessor
    participant O as Observers

    V->>C: pagar(userId, subId)
    C->>P: procesarPago(user, sub)
    P->>PP: procesar(monto)
    PP-->>P: aprobado
    P->>P: crear Invoice + persistir
    P->>O: notificar(evento)
    Note over O: EmailNotificationObserver (factura via Factory)<br/>MetricsServiceObserver (ingresos)<br/>AccessControlObserver (acceso premium)
    C-->>V: factura
```
