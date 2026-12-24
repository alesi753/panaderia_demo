/** Dibujos propios en SVG: sin fotos de terceros ni problemas de licencia. */

export function Espiga({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <path d="M32 62V16" stroke="#a96a1c" strokeWidth="3" strokeLinecap="round" />
      {[14, 26, 38].map((y) => (
        <g key={y} fill="#d99a2b">
          <ellipse cx="24" cy={y + 4} rx="5" ry="9" transform={`rotate(-38 24 ${y + 4})`} />
          <ellipse cx="40" cy={y + 4} rx="5" ry="9" transform={`rotate(38 40 ${y + 4})`} />
        </g>
      ))}
      <ellipse cx="32" cy="10" rx="5" ry="9" fill="#d99a2b" />
    </svg>
  );
}

export function PanDeCampo() {
  return (
    <svg viewBox="0 0 400 300" aria-hidden className="w-full max-w-md">
      <circle cx="200" cy="150" r="140" fill="#f6e3bd" />
      <ellipse cx="200" cy="236" rx="150" ry="16" fill="#3b2415" opacity=".15" />
      <path d="M60 205c0-75 60-120 140-120s140 45 140 120c0 22-20 30-40 30H100c-20 0-40-8-40-30Z" fill="#b86b24" />
      <path d="M80 190c8-55 55-88 120-88s112 33 120 88c-60 18-180 18-240 0Z" fill="#d18a35" />
      <g stroke="#f4d39a" strokeWidth="14" strokeLinecap="round" fill="none">
        <path d="M135 130q18 28 10 58" />
        <path d="M195 115q20 34 10 75" />
        <path d="M255 130q18 26 12 57" />
      </g>
      <g stroke="#a89077" strokeWidth="6" strokeLinecap="round" fill="none" opacity=".7">
        <path d="M150 70q-14-18 0-34" />
        <path d="M200 60q-14-18 0-34" />
        <path d="M250 70q-14-18 0-34" />
      </g>
    </svg>
  );
}

const DIBUJOS: Record<string, React.ReactNode> = {
  Panes: <path d="M6 30c0-12 9-18 18-18s18 6 18 18v6H6Zm9-9 5 8m7-12 4 9" />,
  Facturas: <path d="M7 31C9 17 18 12 24 12s15 5 17 19l-8-5-4 7-5-7-5 7-4-7Z" />,
  Tortas: <path d="M8 38V24h32v14Zm0-7c5 5 11-4 16 0s11-4 16 0M24 24V14m0-4v-2" />,
  Salados: <path d="m24 8 18 30H6Zm-3 16h.1M28 31h.1M17 32h.1" />,
};

export function IconoCategoria({ categoria }: { categoria: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden
      className="size-14 rounded-xl bg-trigo-100 p-1.5"
      fill="none"
      stroke="#8a4f14"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {DIBUJOS[categoria] ?? DIBUJOS.Panes}
    </svg>
  );
}
