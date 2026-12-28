"use client";

import Image from "next/image";
import { CutoutStickers } from "@/components/decor/CutoutStickers";
import { BoardPin, PaperSheet } from "@/components/decor/PaperSheet";
import { resetAllStickerPositions } from "@/components/decor/useDraggable";
import { Button } from "@/components/ui/button";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { ProjectPreviewVideo } from "@/components/ui/ProjectPreviewVideo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectBoard, projects, projectStickers, type Project } from "@/data/portfolio";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type LinkKind = "github" | "youtube" | "live_site";

const textLinkClassName =
  "inline-flex min-h-7 items-center gap-1 rounded font-semibold whitespace-nowrap text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]";

function getProject(id: string) {
  const project = projects.find((entry) => entry.id === id);
  if (!project) throw new Error(`Missing project: ${id}`);
  return project;
}

function ProjectLink({
  project,
  kind,
  href,
  ariaLabel,
  className,
  children,
}: {
  project: Project;
  kind: LinkKind;
  href: string;
  ariaLabel: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <LinkPreview
      href={href}
      ariaLabel={ariaLabel}
      analytics={{ kind, project_id: project.id, project_name: project.title }}
      onClick={() =>
        track("project_link_clicked", {
          project_id: project.id,
          project_name: project.title,
          link_type: kind,
        })
      }
      className={className ?? textLinkClassName}
    >
      {children}
    </LinkPreview>
  );
}

/** Live and Code, plus the second repo when two projects share one entry. */
function TextLinks({ project, className }: { project: Project; className?: string }) {
  const companion = project.card.companion;
  const companionProject = companion ? getProject(companion.id) : null;
  const liveLabel = project.card.liveLabel ?? "Live";

  return (
    <div className={cn("flex flex-wrap items-center gap-x-3.5", className)}>
      {project.link ? (
        <ProjectLink
          project={project}
          kind="live_site"
          href={project.link}
          ariaLabel={`${liveLabel}: ${project.title}`}
        >
          {liveLabel} <span aria-hidden="true">↗</span>
        </ProjectLink>
      ) : null}
      {project.github ? (
        <ProjectLink
          project={project}
          kind="github"
          href={project.github}
          ariaLabel={`Code for ${project.title}`}
        >
          Code <span aria-hidden="true">↗</span>
        </ProjectLink>
      ) : null}
      {companion && companionProject?.github ? (
        <ProjectLink
          project={companionProject}
          kind="github"
          href={companionProject.github}
          ariaLabel={`Code for ${companionProject.title}`}
        >
          {companion.linkLabel} <span aria-hidden="true">↗</span>
        </ProjectLink>
      ) : null}
    </div>
  );
}

/** A screenshot, or its hover/tap demo when the project has one. */
function ProjectShot({
  project,
  sizes,
  className,
}: {
  project: Project;
  sizes: string;
  className?: string;
}) {
  const frameClassName = cn(
    "relative overflow-hidden rounded-[3px] border border-[var(--color-ink)]/15 bg-[var(--color-paper-muted)] shadow-[var(--shadow-shot)]",
    className,
  );

  if (project.video && project.image) {
    return (
      <ProjectPreviewVideo
        video={project.video}
        poster={project.image}
        title={project.title}
        projectId={project.id}
        sizes={sizes}
        className={cn(frameClassName, "mb-0")}
      />
    );
  }

  return (
    <div className={frameClassName}>
      {project.image ? (
        <Image
          src={project.image}
          alt=""
          fill
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: project.card.imagePosition }}
        />
      ) : null}
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const { card } = project;
  const teammates = (project.people ?? []).filter((person) => person.name !== "Harsh");
  const stackLine = card.meta;
  const withLine =
    teammates.length > 0 ? (
      <>
        with{" "}
        {teammates.map((person, index) => (
          <span key={person.name}>
            {index > 0 ? " and " : null}
            {person.github ? (
              <ProjectLink
                project={project}
                kind="github"
                href={person.github}
                ariaLabel={`${person.name} on GitHub`}
                className="underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]"
              >
                {person.name}
              </ProjectLink>
            ) : (
              person.name
            )}
          </span>
        ))}
      </>
    ) : null;

  return (
    <article
      id={`project-${project.id}`}
      data-voice-target="true"
      className="grid scroll-mt-24 gap-4 lg:grid-cols-[minmax(0,688fr)_minmax(0,340fr)] lg:gap-11"
    >
      <div className="relative self-start lg:self-center min-[1200px]:self-start">
        <BoardPin />
        <ProjectShot
          project={project}
          sizes="(min-width: 1024px) 688px, 92vw"
          className="aspect-[688/361]"
        />
      </div>
      <div className="lg:pt-2.5">
        {card.tag ? (
          <p className="inline-block -rotate-2 bg-[var(--color-highlighter)] px-2.5 py-1 font-hand text-lg text-[var(--color-ink)] lg:text-[1.375rem]">
            {card.tag}
          </p>
        ) : null}
        <h3 className="mt-1 text-[2.5rem] leading-[1.2] font-bold tracking-[-0.032em] text-[var(--color-ink)] lg:mt-2 lg:text-[3.5rem]">
          {project.title}
        </h3>
        <p className="mt-1 text-[0.9375rem] leading-[23px] text-[var(--color-ink)] lg:mt-2.5 lg:text-lg lg:leading-7">
          {card.blurb}
        </p>

        <div className="mt-2.5 text-[0.8125rem] leading-5 font-medium text-[var(--color-accent-ink)] lg:mt-4 lg:text-sm lg:leading-[22px]">
          <div className="lg:hidden">
            <p>{card.mobileFact}</p>
            <p>{withLine}</p>
          </div>
          <div className="hidden lg:block">
            {card.facts?.map((fact) => <p key={fact}>{fact}</p>)}
          </div>
        </div>
        <p className="mt-2.5 hidden text-[0.8125rem] text-[var(--color-ink-subtle)] lg:block">
          {stackLine}
          {withLine ? <> · {withLine}</> : null}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-[18px] gap-y-2 text-sm lg:text-[0.9375rem]">
          {project.youtube ? (
            <ProjectLink
              project={project}
              kind="youtube"
              href={project.youtube}
              ariaLabel={`Watch the ${project.title} demo`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--color-ink-deep)] px-5 text-[0.9375rem] font-semibold text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] lg:h-11"
            >
              <span aria-hidden="true">▶</span> Watch the demo
            </ProjectLink>
          ) : null}
          <TextLinks project={project} className="gap-x-[18px]" />
        </div>
      </div>
    </article>
  );
}

function PinnedTile({
  project,
  large = false,
  className,
}: {
  project: Project;
  large?: boolean;
  className?: string;
}) {
  const { card } = project;
  const title = card.title ?? project.title;

  return (
    <article
      id={`project-${project.id}`}
      data-voice-target="true"
      className={cn("flex min-w-0 scroll-mt-24 flex-col", className)}
    >
      <div className="relative">
        <BoardPin />
        <ProjectShot
          project={project}
          sizes={
            large
              ? "(min-width: 1024px) 524px, 92vw"
              : "(min-width: 1024px) 341px, (min-width: 640px) 44vw, 42vw"
          }
          className={cn(
            "aspect-[158/84]",
            large ? "lg:aspect-[524/230]" : "lg:aspect-[250/142]",
          )}
        />
      </div>
      <h3 className="mt-2.5 text-[1.0625rem] leading-tight font-semibold tracking-[-0.02em] text-[var(--color-ink)] lg:mt-5 lg:text-[1.3125rem]">
        {title}
      </h3>
      <p className="mt-2 hidden text-sm leading-[21px] text-[var(--color-ink-muted)] sm:block">
        {card.blurb}
      </p>
      {card.tag ? (
        <p className="font-hand text-[0.9375rem] text-[var(--color-accent-ink)] lg:mt-2.5 lg:text-lg">
          <span className="sm:hidden">{card.mobileTag ?? card.tag}</span>
          <span className="hidden sm:inline">{card.tag}</span>
        </p>
      ) : null}
      <TextLinks project={project} className="mt-auto pt-0.5 text-[0.8125rem] lg:pt-1.5" />
    </article>
  );
}

function BoardRow({ project }: { project: Project }) {
  const { card } = project;
  const title = card.title ?? project.title;
  const companionId = card.companion?.id;
  const href = project.link ?? project.github;

  const content = (
    <div
      id={companionId ? `project-${companionId}` : undefined}
      data-voice-target={companionId ? "true" : undefined}
      className="relative grid scroll-mt-24 grid-cols-[5rem_minmax(0,1fr)_auto] items-center gap-x-3 py-3 md:grid-cols-[6.25rem_minmax(0,1fr)_minmax(0,12rem)] md:gap-x-6 lg:grid-cols-[6.25rem_13.75rem_minmax(0,1fr)_7.5rem_11rem] lg:py-4"
    >
      <ProjectShot
        project={project}
        sizes="(min-width: 768px) 100px, 80px"
        className={cn("h-12 w-20 md:h-14 md:w-[6.25rem]", project.video && "z-10")}
      />
      <div className="min-w-0 lg:contents">
        <h3 className="text-[0.9375rem] font-semibold tracking-[-0.015em] text-[var(--color-ink)] lg:text-[1.1875rem]">
          {title}
        </h3>
        <p className="mt-0.5 text-[0.8125rem] text-[var(--color-ink-muted)] lg:mt-0 lg:text-[0.9375rem]">
          <span className="md:hidden">{card.mobileBlurb ?? card.blurb}</span>
          <span className="hidden md:inline">{card.blurb}</span>
        </p>
        {/* Two repos cannot hide behind one arrow, so small screens spell them out. */}
        {companionId ? <TextLinks project={project} className="text-xs md:hidden" /> : null}
      </div>
      <p className="hidden text-[0.8125rem] text-[var(--color-ink-subtle)] lg:block">{card.meta}</p>
      <TextLinks project={project} className="hidden justify-end text-[0.8125rem] md:flex" />
      {href && !companionId ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title}`}
          onClick={() =>
            track("project_link_clicked", {
              project_id: project.id,
              project_name: project.title,
              link_type: project.link ? "live_site" : "github",
            })
          }
          className="flex justify-end self-stretch text-[var(--color-accent-ink)] after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] md:hidden"
        >
          <span className="self-center" aria-hidden="true">
            ↗
          </span>
        </a>
      ) : null}
    </div>
  );

  return (
    <li
      id={`project-${project.id}`}
      data-voice-target="true"
      className="scroll-mt-24 border-t border-[var(--color-ink)]/10 first:border-t-0"
    >
      {content}
    </li>
  );
}

export function ProjectsSection() {
  const featured = getProject(projectBoard.featured);
  const pinned = projectBoard.pinned.map(getProject);
  const large = projectBoard.large.map(getProject);
  const listed = projectBoard.listed.map(getProject);
  const oddTiles = (pinned.length + large.length) % 2 === 1;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 animate-fade-up min-[1200px]:-mx-6"
    >
      <CutoutStickers stickers={projectStickers} />
      <SectionHeading id="projects-heading" title="Projects" accent="pinned up" size="lg" onMat />

      <PaperSheet className="px-4 pt-8 pb-4 lg:px-10 lg:pt-12 lg:pb-6">
        <FeaturedProject project={featured} />

        <div className="mt-4 grid grid-cols-2 gap-x-2.5 gap-y-5 border-t border-[var(--color-ink)]/15 pt-5 lg:mt-[38px] lg:grid-cols-6 lg:gap-x-6 lg:gap-y-10 lg:pt-10">
          {pinned.map((project) => (
            <PinnedTile key={project.id} project={project} className="lg:col-span-2" />
          ))}
          {large.map((project, index) => (
            <PinnedTile
              key={project.id}
              project={project}
              large
              className={cn(
                "lg:col-span-3",
                oddTiles && index === large.length - 1 && "max-lg:col-span-2",
              )}
            />
          ))}
        </div>

        <h3 className="mt-4 border-t border-[var(--color-ink)]/15 pt-3 font-hand text-[1.375rem] text-[var(--color-ink-deep)] lg:mt-6 lg:pt-4 lg:text-[1.75rem]">
          also on the board
        </h3>
        <ul className="mt-2 lg:mt-5">
          {listed.map((project) => (
            <BoardRow key={project.id} project={project} />
          ))}
        </ul>
      </PaperSheet>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => {
          track("stickers_reset");
          resetAllStickerPositions();
        }}
        className="relative z-30 mt-4 hidden font-hand xl:inline-flex"
      >
        Reset stickers
      </Button>
    </section>
  );
}
