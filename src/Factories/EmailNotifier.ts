import { INotifier } from "./INotifier";

export class EmailNotifier implements INotifier {
  readonly canal = "Email";

  enviar(destino: string, mensaje: string): void {
    console.log(`  [Email -> ${destino}] ${mensaje}`);
  }
}
