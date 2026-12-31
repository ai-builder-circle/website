import Image from "next/image";
import { Section } from "@/components/Section";
import { projects, type ForgeProject } from "@/content/projects";

// Credits and status. Status is always shown, so nothing in progress reads
// as finished.
function Facts({ project }: { project: ForgeProject }) {
  const facts = [
    ...project.credits.map(({ role, names }) => ({
      label: role,
      value: names.join(", "),
    })),
    { label: "Status", value: project.status },
  ];
  // The label column is only as wide as this card's labels need.
  const columns = project.flagship
    ? "grid-cols-[6.75rem_1fr]"
    : "grid-cols-[4rem_1fr]";
  return (
    <dl className="space-y-3 text-sm">
      {facts.map(({ label, value }) => (
        <div key={label} className={`grid gap-4 ${columns}`}>
          <dt className="text-muted">{label}</dt>
          <dd className="text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function FlagshipCard({ project }: { project: ForgeProject }) {
  const { image } = project;
  return (
    <article
      className={`grid overflow-hidden rounded-sm border border-line bg-surface ${
        image ? "md:grid-cols-[4fr_5fr]" : ""
      }`}
    >
      {image && (
        // Artwork, not a photo: never cropped, no gradient over it.
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1104px) 455px, (min-width: 768px) 42vw, 100vw"
          className="h-auto w-full self-center md:max-lg:pl-8"
        />
      )}
      <div className="flex flex-col justify-center p-8 lg:p-12">
        <p className="text-sm text-silver">FORGE&rsquo;s flagship project</p>
        <h3 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-6xl">
          {project.name}
        </h3>
        {project.line && (
          <p className="mt-4 text-balance font-display text-xl font-medium text-silver sm:text-2xl">
            {project.line}
          </p>
        )}
        <p className="mb-10 mt-5 text-pretty text-lg leading-relaxed text-muted">
          {project.problem}
        </p>
        <Facts project={project} />
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: ForgeProject }) {
  return (
    <article className="flex h-full flex-col bg-canvas p-8 sm:p-10">
      <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
        {project.name}
      </h3>
      <p className="mb-8 mt-3 text-pretty leading-relaxed text-muted">
        {project.problem}
      </p>
      <div className="mt-auto">
        <Facts project={project} />
      </div>
    </article>
  );
}

export function Projects() {
  const flagship = projects.find((project) => project.flagship);
  const others = projects.filter((project) => project !== flagship);
  return (
    <Section id="shipped" label="What we’ve shipped">
      <div className="mt-12 space-y-4 sm:mt-16">
        {flagship && <FlagshipCard project={flagship} />}
        <ul className="grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2">
          {others.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
