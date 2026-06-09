import { INotifier } from "./INotifier";

export class PushNotifier implements INotifier {
  readonly canal = "Push";

  enviar(destino: string, mensaje: string): void {
    console.log(`  [Push -> dispositivo ${destino}] ${mensaje}`);
  }
}
