import { createElement } from "react";
import Image from "next/image";
import { FiMail } from "react-icons/fi";
import type { IconType } from "react-icons";
import { PaperSheet } from "@/components/decor/PaperSheet";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  techDrawer,
  techPipeline,
  techShelves,
  type TechStep,
  type TechStepItem,
} from "@/data/portfolio";
import { getStackIcon, getStackImageIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

/** Short names used on this sheet that the shared icon map knows differently. */
const iconAliases: Record<string, string> = {
  Express: "Express.js",
  "WhatsApp API": "WhatsApp Business API",
};

const extraIcons: Record<string, IconType> = { "AWS SES": FiMail };

function getToolIcon(name: string) {
  return getStackIcon(iconAliases[name] ?? name) ?? extraIcons[name];
}

function ToolMark({ item }: { item: TechStepItem }) {
  if (item.technique) {
    return (
      <span className="flex size-8 shrink-0 items-center justify-center lg:size-[38px]" aria-hidden="true">
        <span className="size-2 rounded-full bg-[var(--color-accent)] lg:size-2.5" />
      </span>
    );
  }

  const imageIcon = getStackImageIcon(item.name);
  const Icon = getToolIcon(item.name);

  return (
    <span
      className="flex size-8 shrink-0 items-center justify-center rounded-[9px] border border-[var(--color-ink)]/10 bg-white text-[var(--color-ink)] lg:size-[38px]"
      aria-hidden="true"
    >
      {imageIcon ? (
        <Image
          src={imageIcon}
          alt=""
          width={24}
          height={24}
          className="size-5 object-contain lg:size-6"
        />
      ) : Icon ? (
        createElement(Icon, { className: "size-5 lg:size-6" })
      ) : null}
    </span>
  );
}

function PipelineStep({ step, number, last }: { step: TechStep; number: number; last: boolean }) {
  return (
    <li
      className={cn(
        "relative flex min-w-0 flex-col rounded-[10px] p-4 lg:min-h-[412px] lg:px-3 lg:pt-5 min-[1200px]:px-5",
        number % 2 === 1 ? "bg-[var(--color-step-green)]" : "bg-[var(--color-step-sand)]",
      )}
    >
      <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-4">
        <span
          className="font-hand text-lg text-[var(--color-accent-ink)] lg:flex lg:size-10 lg:items-center lg:justify-center lg:rounded-full lg:border lg:border-[var(--color-ink)] lg:text-[1.375rem] lg:text-[var(--color-ink)]"
          aria-hidden="true"
        >
          {number}
        </span>
        <h4 className="text-2xl font-bold tracking-[-0.027em] text-[var(--color-ink)] min-[1200px]:text-[1.875rem]">
          {step.title}
        </h4>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-x-1 gap-y-3 lg:mt-[22px] lg:grid-cols-1 lg:gap-y-3.5">
        {step.items.map((item) => (
          <li key={item.name} className="flex min-w-0 items-center gap-1.5 lg:gap-2 min-[1200px]:gap-3">
            <ToolMark item={item} />
            <span
              className={cn(
                "text-[0.8125rem] leading-tight min-[1200px]:text-[1.0625rem]",
                item.technique
                  ? "font-medium text-[var(--color-ink-muted)]"
                  : "font-semibold text-[var(--color-ink)]",
              )}
            >
              {item.name}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-[0.8125rem] leading-[19px] text-[var(--color-ink)] lg:mt-auto lg:max-w-[12.75rem] lg:pt-4">
        {step.note}
      </p>

      {last ? null : (
        <span
          className="absolute top-[190px] -right-[25px] hidden w-6 text-center font-hand text-2xl text-[var(--color-accent-ink)] lg:block"
          aria-hidden="true"
        >
          →
        </span>
      )}
    </li>
  );
}

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="relative scroll-mt-24 animate-fade-up min-[1200px]:-mx-6"
    >
      <SectionHeading id="tech-stack-heading" title="Tech" accent="I build with" size="lg" onMat />

      <PaperSheet className="px-4 pt-7 pb-4 lg:px-12 lg:pt-9 lg:pb-6">
        <h3 className="px-1 text-[2.25rem] leading-tight font-bold tracking-[-0.03em] text-[var(--color-ink-deep)] lg:px-0 lg:text-[3.25rem]">
          Agents first.
        </h3>
        <p className="mt-1 px-1 font-hand text-lg leading-6 text-[var(--color-ink-muted)] lg:px-0 lg:text-2xl lg:leading-9">
          how I make an agent useful, and <span className="hidden lg:inline">then </span>keep it
          that way
        </p>

        <ol className="mt-4 grid gap-3 md:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:gap-7">
          {techPipeline.map((step, index) => (
            <PipelineStep
              key={step.title}
              step={step}
              number={index + 1}
              last={index === techPipeline.length - 1}
            />
          ))}
        </ol>

        <div className="mt-6 grid gap-6 px-1 lg:mt-8 lg:grid-cols-2 lg:gap-x-12 lg:border-t lg:border-[var(--color-ink)]/15 lg:px-0 lg:pt-5">
          {techShelves.map((shelf) => (
            <section key={shelf.title}>
              <h4 className="font-hand text-[1.375rem] text-[var(--color-ink-deep)] lg:text-[1.625rem]">
                {shelf.title}
              </h4>
              <ul className="mt-3 grid grid-cols-2 gap-x-2 gap-y-3 sm:grid-cols-4 lg:grid-cols-3">
                {shelf.items.map((name) => (
                  <li key={name} className="flex min-w-0 items-center gap-2 min-[1200px]:gap-2.5">
                    <ToolMark item={{ name }} />
                    <span className="text-[0.8125rem] leading-tight font-semibold text-[var(--color-ink)] min-[1200px]:text-[0.9375rem]">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-6 border-t border-[var(--color-ink)]/10 px-1 pt-3 lg:px-0 lg:pt-4">
          <h4 className="font-hand text-base text-[var(--color-accent-ink)] lg:text-xl">
            also in the drawer
          </h4>
          <ul className="mt-2 flex flex-wrap gap-2">
            {techDrawer.map((name) => {
              const Icon = getToolIcon(name);

              return (
                <li
                  key={name}
                  className="flex items-center gap-1.5 rounded-full border border-[var(--color-ink)]/10 bg-white/70 px-2.5 py-1 text-[0.8125rem] text-[var(--color-ink-muted)]"
                >
                  {Icon
                    ? createElement(Icon, {
                        className: "size-3.5 shrink-0 text-[var(--color-ink)]",
                        "aria-hidden": true,
                      })
                    : null}
                  {name}
                </li>
              );
            })}
          </ul>
        </div>
      </PaperSheet>
    </section>
  );
}
