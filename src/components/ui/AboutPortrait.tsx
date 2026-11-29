"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

/** Foto potret dengan latar blob organik + floating animation. */
export function AboutPortrait({ src, alt }: { src: string; alt: string }) {
  const reduced = useReducedMotion();

  const floatPhoto = reduced ? {} : { y: [0, -12, 0] };
  const floatBlobLarge = reduced ? {} : { y: [0, 8, 0], x: [0, -4, 0] };
  const floatBlobSmall = reduced ? {} : { y: [0, -6, 0], x: [0, 3, 0] };

  const transitionPhoto = { duration: 4, ease: "easeInOut", repeat: Infinity };
  const transitionBlobLarge = { duration: 6, ease: "easeInOut", repeat: Infinity };
  const transitionBlobSmall = { duration: 5, ease: "easeInOut", repeat: Infinity };

  return (
    <div className="relative isolate mx-auto w-full max-w-2xl">
      <motion.svg
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full"
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        animate={floatBlobLarge}
        transition={transitionBlobLarge}
      >
        {/* blob besar kiri-bawah */}
        <path
          d="M96 152c34-46 96-52 140-24s62 84 44 132-62 84-116 92-108-12-130-52-6-104 62-148Z"
          fill="#E8EAF2"
        />
        {/* blob kecil kanan-atas */}
        <motion.path
          d="M292 108c26-8 56 12 62 40s-8 58-32 66-52-6-60-30 -4-68 30-76Z"
          fill="#7886A8"
          opacity={0.18}
          animate={floatBlobSmall}
          transition={transitionBlobSmall}
        />
      </motion.svg>

      <motion.div
        className="relative aspect-[3/4] w-full overflow-hidden rounded-t-lg"
        style={{
          maskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
        }}
        animate={floatPhoto}
        transition={transitionPhoto}
      >
        <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 95vw, 672px" className="object-cover" />
      </motion.div>
    </div>
  );
}
