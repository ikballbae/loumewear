import Image from "next/image";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { formatRupiah, type Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  compact = false,
  className = "",
}: ProductCardProps) {
  return (
    <a
      href={product.linkTikTokShop}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Beli ${product.nama} di TikTok Shop`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(202,63,130,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2 ${
        compact ? "p-3.5 md:p-4" : "p-4 md:p-5"
      } ${className}`}
    >
      {product.diskon && (
        <span className="glass-chip absolute top-3.5 right-3.5 z-10 rounded-full px-2.5 py-1 text-[11px] font-semibold text-text-main">
          {product.diskon}
        </span>
      )}

      <div
        className={`relative w-full overflow-hidden rounded-[20px] bg-white/60 ${
          compact ? "aspect-[4/4.3]" : "aspect-[4/4.4]"
        }`}
      >
        <Image
          src={product.gambar}
          alt={`${product.nama} - ${product.subjudul}`}
          fill
          sizes="(max-width: 768px) 80vw, 28vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="mt-3.5 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h3
            className={`truncate font-semibold text-text-main ${
              compact ? "text-[14px] md:text-[15px]" : "text-[15px] md:text-base"
            }`}
          >
            {product.nama}
          </h3>
          <div className="mt-1 flex flex-wrap items-baseline gap-2">
            <span
              className={`font-semibold text-muted-pink ${
                compact ? "text-[13px] md:text-sm" : "text-sm md:text-[15px]"
              }`}
            >
              {formatRupiah(product.harga)}
            </span>
            {product.hargaCoret && (
              <span className="text-xs text-text-soft line-through">
                {formatRupiah(product.hargaCoret)}
              </span>
            )}
          </div>
        </div>

        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-muted-pink shadow-xs transition-colors duration-200 group-hover:bg-muted-pink group-hover:text-white"
        >
          <ArrowUpRightIcon className="h-4 w-4" />
        </span>
      </div>
    </a>
  );
}
