import Image from "next/image";
import { ABOUT_PHOTO, PROFILE } from "@/config";

// Foto statis: tanpa efek putar/cermin dan tanpa bingkai berwarna.
export default function AboutPhoto() {
  return (
    <div className="mx-auto w-full max-w-[280px]">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line shadow-xl">
        <Image src={ABOUT_PHOTO} alt={`Foto ${PROFILE.name}`} width={800} height={1000} unoptimized draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </div>
  );
}
