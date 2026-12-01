import Image from "next/image";
import { cn, initials } from "@/lib/utils";

export function Avatar({ src, name, size = 40, className }: { src?: string; name: string; size?: number; className?: string }) {
  if (src) {
    return <Image src={src} alt={name} width={size} height={size} className={cn("rounded-full object-cover", className)} style={{ width: size, height: size }} />;
  }
  return (
    <div className={cn("rounded-full bg-brand-blue2 text-white flex items-center justify-center font-semibold", className)} style={{ width: size, height: size, fontSize: Math.max(12, size * 0.35) }} aria-label={name}>
      {initials(name)}
    </div>
  );
}
