import Image from "next/image";
import { Brand } from "@/modules/brand/domain/brand";

/** Logotipo horizontal oficial servido por el backend, siempre sobre blanco. */
export function BrandLogo({ width = 220, priority = false }: { width?: number; priority?: boolean }) {
  const height = Math.round((width * Brand.logoSize.height) / Brand.logoSize.width);
  return (
    <Image
      src={Brand.assets.logoHorizontal}
      alt={Brand.logoAlt}
      width={width}
      height={height}
      priority={priority}
      unoptimized
      className="object-contain"
    />
  );
}
