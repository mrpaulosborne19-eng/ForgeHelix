export function PhotoBand({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <section className="px-5 md:px-8 py-12 md:py-20">
      <div
        className="reveal mx-auto"
        style={{
          maxWidth: "1280px",
          aspectRatio: "21 / 8",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            filter: "saturate(0.92) contrast(1.05)",
          }}
        />
      </div>
    </section>
  );
}
