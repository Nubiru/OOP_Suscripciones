// Generador simple de identificadores incrementales y deterministas.
// (Evita depender de fechas/azar para que la salida del demo sea reproducible.)

const contadores = new Map<string, number>();

export function generarId(prefijo: string): string {
  const actual = (contadores.get(prefijo) ?? 0) + 1;
  contadores.set(prefijo, actual);
  return `${prefijo}-${String(actual).padStart(4, "0")}`;
}
