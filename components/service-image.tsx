import Image from "next/image"
import { Gift } from "lucide-react"

/** Category photo, or a decorated placeholder until a real photo is added. */
export function ServiceImage({
  src,
  alt,
  es,
  illustrative = false,
  className = "",
}: {
  src?: string
  alt: string
  es: boolean
  illustrative?: boolean
  className?: string
}) {
  if (src) {
    return (
      <>
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {illustrative && (
          <span className="absolute bottom-3 left-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
            {es ? "Imagen ilustrativa" : "Illustration"}
          </span>
        )}
      </>
    )
  }
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary/25 via-secondary to-primary/10">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 shadow-sm">
        <Gift className="h-8 w-8 text-primary" />
      </div>
      <span className="font-serif text-lg font-semibold text-foreground/80">{alt}</span>
      <span className="text-xs uppercase tracking-widest text-muted-foreground">
        {es ? "Fotos próximamente" : "Photos coming soon"}
      </span>
    </div>
  )
}
