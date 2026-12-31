import { Photo } from "@/components/Photo";
import { Section } from "@/components/Section";
import { events, type ForgeEvent } from "@/content/events";
import type { ContentImage } from "@/content/types";

const ratio = (image: ContentImage) => image.width / image.height;

function EventText({ event }: { event: ForgeEvent }) {
  return (
    <div>
      <p className="text-sm text-silver">
        <time dateTime={event.date}>{event.dateLabel}</time>
      </p>
      <h3
        className={`mt-3 text-balance font-display font-semibold leading-tight tracking-tight text-ink ${
          event.featured ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {event.title}
        {event.session && (
          <span className="mt-2 block text-xl font-medium tracking-normal text-silver sm:text-2xl">
            {event.session}
          </span>
        )}
      </h3>
      <p
        className={`mt-5 max-w-2xl text-pretty leading-relaxed text-muted ${
          event.featured ? "text-lg" : ""
        }`}
      >
        {event.summary}
      </p>
    </div>
  );
}

// One uncropped row: each photo's width follows its aspect ratio, so they all
// end up the same height. On phones the first photo takes a row of its own.
function PhotoRow({ images }: { images: ContentImage[] }) {
  const total = images.reduce((sum, image) => sum + ratio(image), 0);
  const paired = images.length > 2;
  return (
    <div className="mt-10 flex flex-wrap gap-3 sm:mt-12 sm:flex-nowrap sm:gap-4">
      {images.map((image, i) => {
        const share = ratio(image) / total;
        const ownRow = i === 0 || !paired;
        return (
          <Photo
            key={image.src}
            image={image}
            sizes={`(min-width: 1104px) ${Math.round(share * 1024)}px, (min-width: 640px) ${Math.round(share * 100)}vw, ${ownRow ? 100 : 50}vw`}
            className={ownRow ? "basis-full sm:basis-0" : "basis-0"}
            style={{ flexGrow: ratio(image), aspectRatio: ratio(image) }}
          />
        );
      })}
    </div>
  );
}

function FeaturedEvent({ event }: { event: ForgeEvent }) {
  return (
    <>
      <EventText event={event} />
      <PhotoRow images={event.images} />
      {event.quote && (
        <figure className="mt-10 max-w-3xl border-l border-silver/40 pl-6 sm:mt-12 sm:pl-8">
          <blockquote className="font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
            <p>&ldquo;{event.quote.text}&rdquo;</p>
          </blockquote>
          <figcaption className="mt-5 text-sm text-muted">
            <span className="text-silver">{event.quote.name}</span>,{" "}
            {event.quote.role}
          </figcaption>
        </figure>
      )}
    </>
  );
}

// Text comes first on phones, as in featured events, so stacked photos always
// sit under their own heading. From `sm` up the photos move to the left.
function CompactEvent({ event }: { event: ForgeEvent }) {
  return (
    <div className="grid gap-8 sm:grid-cols-[2fr_3fr] sm:items-center sm:gap-12">
      <EventText event={event} />
      {event.images.length > 0 && (
        <div className="grid gap-3 sm:-order-1 sm:gap-4">
          {event.images.map((image) => (
            <Photo
              key={image.src}
              image={image}
              sizes="(min-width: 1104px) 390px, (min-width: 640px) 38vw, 100vw"
              className={ratio(image) < 1 ? "aspect-[4/5]" : "aspect-[3/2]"}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function Proof() {
  return (
    <Section id="proof" label="What we’ve done">
      <ol className="mt-12 space-y-20 sm:mt-16 sm:space-y-32">
        {events.map((event) => (
          <li key={event.slug}>
            {event.featured ? (
              <FeaturedEvent event={event} />
            ) : (
              <CompactEvent event={event} />
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
