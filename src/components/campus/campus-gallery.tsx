import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import { CAMPUS_GALLERY, SEDES } from "@/data/undc";

export function CampusGallery() {
  return (
    <section className="card p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="font-semibold flex items-center gap-2">
          <Camera size={18} className="text-brand-green" /> Campus UNDC en imágenes
        </h2>
        <Link href="/carpool" className="text-sm text-brand-blue2 font-medium flex items-center gap-1">
          Ver sedes <ArrowRight size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {CAMPUS_GALLERY.map((photo) => (
          <figure key={photo.src} className="relative aspect-[4/3] rounded-xl overflow-hidden group">
            <Image
              src={photo.src}
              alt={photo.caption}
              fill
              sizes="(max-width: 640px) 50vw, 240px"
              className="object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <figcaption className="absolute bottom-2 left-2 right-2 text-white">
              <div className="text-xs font-semibold leading-tight">{photo.caption}</div>
              <div className="text-[10px] text-white/80">{SEDES[photo.sede].distrito.split(",")[0]}</div>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="text-[11px] muted mt-3">
        Fotografías del campus y jornadas institucionales de la Universidad Nacional de Cañete.
      </p>
    </section>
  );
}
