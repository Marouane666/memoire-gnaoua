/** Guembri dessiné au trait : caisse en bois tendue de peau, manche rond, trois cordes. */
export function GuembriDrawing({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 640"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      {/* Manche */}
      <path d="M72 18 C72 10 88 10 88 18 L90 300 L70 300 Z" />
      <path d="M80 8 L80 0" />
      {/* Chevilles / anneaux de cuir */}
      <path d="M66 46 h28 M66 84 h28 M66 122 h28" opacity="0.7" />
      {/* Plaque métallique (sersera) */}
      <path d="M80 18 C112 6 132 26 128 52 C124 72 100 70 90 58" opacity="0.75" />
      <circle cx="116" cy="30" r="2" />
      <circle cx="124" cy="44" r="2" />
      <circle cx="108" cy="52" r="2" />
      {/* Caisse */}
      <path d="M38 300 C30 300 26 306 26 316 L30 600 C30 618 40 628 58 628 L102 628 C120 628 130 618 130 600 L134 316 C134 306 130 300 122 300 Z" />
      {/* Peau tendue et couture */}
      <path d="M34 340 C70 330 90 330 126 340" opacity="0.6" />
      <path d="M36 360 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6" opacity="0.45" />
      {/* Cordes */}
      <path d="M76 40 L74 590 M80 40 L80 590 M84 40 L86 590" strokeWidth="0.7" opacity="0.9" />
      {/* Chevalet */}
      <path d="M64 560 h32" strokeWidth="2.4" />
      {/* Ouïe */}
      <circle cx="80" cy="470" r="5" opacity="0.6" />
    </svg>
  );
}
