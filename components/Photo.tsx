// Hiển thị ảnh thật nếu có `src`, nếu chưa có thì hiện khung placeholder kèm ghi chú
export default function Photo({ src, label, className = "" }: { src?: string; label: string; className?: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={label} className={`h-full w-full object-cover ${className}`} />;
  }
  return (
    <div className={`photo-ph flex h-full w-full items-start justify-end ${className}`} role="img" aria-label={label}>
      <span className="m-4 rounded bg-black/30 px-2.5 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm">
        📷 {label}
      </span>
    </div>
  );
}
