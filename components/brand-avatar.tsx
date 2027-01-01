import Image from "next/image";

export default function BrandAvatar({ priority = false }: { priority?: boolean }) {
  return (
    <span className="brand-mark brand-avatar" aria-hidden="true">
      <Image
        className="brand-avatar-image"
        src="/hero-cutout.webp"
        alt=""
        fill
        priority={priority}
        quality={95}
        sizes="40px"
      />
    </span>
  );
}
