interface VisitPreviewProps {
  zh: boolean;
  /** Supply the Tencent Maps embed URL when the location is ready. */
  embedUrl?: string;
}

export default function VisitPreview({ zh, embedUrl }: VisitPreviewProps) {
  const title = zh ? "腾讯地图" : "Tencent Maps";

  return (
    <section
      id="factory-locations"
      aria-labelledby="map-heading"
      className="mb-16 w-full scroll-mt-24"
    >
      <h2 id="map-heading" className="sr-only">{title}</h2>
      <div className="h-[clamp(300px,40vw,520px)] w-full overflow-hidden rounded-2xl border border-[#cfbc9f] bg-[#faf8f1]">
        {embedUrl ? (
          <iframe
            title={title}
            src={embedUrl}
            loading="lazy"
            allowFullScreen
            className="block size-full border-0"
          />
        ) : (
          <div aria-hidden="true" className="grid size-full place-items-center text-sm tracking-wider text-[#826846]">
            {title}
          </div>
        )}
      </div>
    </section>
  );
}
