import { INotifier } from "./INotifier";

export class SmsNotifier implements INotifier {
  readonly canal = "SMS";

  enviar(destino: string, mensaje: string): void {
    console.log(`  [SMS -> ${destino}] ${mensaje}`);
  }
}
