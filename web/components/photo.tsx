import Image from "next/image";

/** Tanpa src, yang tampil cuma kotak kosong dengan ukuran yang sama. */
export function Photo({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <span className={`relative block bg-photo ${className}`}>
      {src && <Image src={src} alt={alt} fill loading={eager ? "eager" : "lazy"} className="object-cover" />}
    </span>
  );
}
