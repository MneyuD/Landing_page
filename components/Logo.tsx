// Logo chính thức Công ty TNHH SX TM DV Vận tải Phan Hoàng Minh (public/logo.png)
export function LogoMark({ size = 44 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo.svg" width={size} height={size} alt="Phan Hoàng Minh" className="object-contain" />;
}

export default function Logo({ tagline, light = false }: { tagline: string; light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${light ? "bg-white p-1" : ""}`}><LogoMark size={light ? 40 : 46} /></span>
      <span className="leading-tight">
        <span className={`block whitespace-nowrap text-[17px] font-extrabold tracking-wide ${light ? "text-white" : "text-navy-900"}`}>PHAN HOÀNG MINH</span>
        <span className={`block whitespace-nowrap text-[11px] font-medium ${light ? "text-white/60" : "text-slate-500"}`}>{tagline}</span>
      </span>
    </span>
  );
}
