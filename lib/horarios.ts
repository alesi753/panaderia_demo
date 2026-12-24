export const ZONA = "America/Argentina/Buenos_Aires";
export const DIAS = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"] as const;

export type Dia = (typeof DIAS)[number];
export type Franja = [string, string];
export type Horarios = Record<Dia, Franja[]>;

export const NOMBRE_DIA: Record<Dia, string> = {
  domingo: "Domingo",
  lunes: "Lunes",
  martes: "Martes",
  miercoles: "Miércoles",
  jueves: "Jueves",
  viernes: "Viernes",
  sabado: "Sábado",
};

export interface Estado {
  abierto: boolean;
  detalle: string;
  dia: Dia;
}

function aMinutos(hora: string): number {
  const [h = 0, m = 0] = hora.split(":").map(Number);
  return h * 60 + m;
}

/** Día y minutos del día en Argentina, sin importar dónde esté el visitante. */
export function momentoArgentino(fecha: Date): { indice: number; minutos: number } {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: ZONA,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(fecha);
  const valor = (tipo: Intl.DateTimeFormatPartTypes) => partes.find((p) => p.type === tipo)?.value ?? "";
  const indice = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(valor("weekday"));
  return { indice, minutos: Number(valor("hour")) * 60 + Number(valor("minute")) };
}

/** Función pura: abierto desde la hora de apertura (incluida) hasta la de cierre (excluida). */
export function estadoNegocio(fecha: Date, horarios: Horarios): Estado {
  const { indice, minutos } = momentoArgentino(fecha);
  const dia = DIAS[indice]!;

  const actual = horarios[dia].find(([desde, hasta]) => minutos >= aMinutos(desde) && minutos < aMinutos(hasta));
  if (actual) return { abierto: true, detalle: `Cierra a las ${actual[1]}`, dia };

  for (let salto = 0; salto <= 7; salto++) {
    const otro = DIAS[(indice + salto) % 7]!;
    const proxima = [...horarios[otro]]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .find(([desde]) => salto > 0 || aMinutos(desde) > minutos);
    if (!proxima) continue;
    const cuando = salto === 0 ? "" : salto === 1 ? "mañana " : `el ${NOMBRE_DIA[otro].toLowerCase()} `;
    return { abierto: false, detalle: `Abre ${cuando}a las ${proxima[0]}`, dia };
  }
  return { abierto: false, detalle: "Sin horarios cargados", dia };
}
