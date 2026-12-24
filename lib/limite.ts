/**
 * Límite simple de envíos por IP, en memoria.
 * En Vercel cada instancia tiene su propia memoria: frena el abuso casual,
 * no un ataque. Para un cliente real, usar un almacén compartido (p. ej. Upstash Redis).
 */
export function crearLimitador({ maximo, ventanaMs }: { maximo: number; ventanaMs: number }) {
  const registros = new Map<string, number[]>();

  return function permitir(clave: string, ahora = Date.now()): boolean {
    if (registros.size > 5000) registros.clear();
    const recientes = (registros.get(clave) ?? []).filter((t) => ahora - t < ventanaMs);
    const ok = recientes.length < maximo;
    if (ok) recientes.push(ahora);
    registros.set(clave, recientes);
    return ok;
  };
}
