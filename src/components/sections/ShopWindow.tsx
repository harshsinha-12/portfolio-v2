"use client";

import Image from "next/image";
import { BoardPin, PaperSheet } from "@/components/decor/PaperSheet";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { shopProducts, type ShopProduct, type ShopScreen } from "@/data/portfolio";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const phoneClassName =
  "overflow-hidden rounded-[22px] border border-[var(--color-ink)]/15 shadow-[6px_9px_0_var(--color-shadow)]";

const focusClassName =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]";

function ProductLink({ product, className }: { product: ShopProduct; className: string }) {
  return (
    <LinkPreview
      href={product.link.href}
      ariaLabel={`${product.link.label}: ${product.name}`}
      analytics={{ kind: "live_site", project_id: product.id, project_name: product.name }}
      onClick={() =>
        track("project_link_clicked", {
          project_id: product.id,
          project_name: product.name,
          link_type: "live_site",
        })
      }
      className={cn(focusClassName, className)}
    >
      {product.link.label}
      <span aria-hidden="true">↗</span>
    </LinkPreview>
  );
}

/** Store links once they exist, a plain "coming" line until then. */
function ProductApps({ product, className }: { product: ShopProduct; className?: string }) {
  const { apps } = product;
  if (!apps) return null;

  const stores = [
    { label: "App Store", href: apps.appStore },
    { label: "Google Play", href: apps.googlePlay },
  ].filter((store): store is { label: string; href: string } => Boolean(store.href));

  if (stores.length === 0) {
    return <p className={cn("text-sm text-[var(--color-ink-muted)]", className)}>{apps.coming}</p>;
  }

  return (
    <p className={cn("flex flex-wrap gap-x-4 text-sm font-semibold", className)}>
      {stores.map((store) => (
        <a
          key={store.label}
          href={store.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${product.name} on ${store.label}`}
          onClick={() =>
            track("project_link_clicked", {
              project_id: product.id,
              project_name: product.name,
              link_type: store.label,
            })
          }
          className={cn(
            focusClassName,
            "inline-flex min-h-7 items-center gap-1 text-[var(--color-ink)] hover:text-[var(--color-accent-hover)]",
          )}
        >
          {store.label}
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </p>
  );
}

function Phone({
  screen,
  sizes,
  className,
}: {
  screen: ShopScreen;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={cn(phoneClassName, "aspect-[180/390]", className)}>
      <Image
        src={screen.src}
        alt={screen.alt}
        width={585}
        height={1266}
        sizes={sizes}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function Cover({ product, sizes }: { product: ShopProduct; sizes: string }) {
  return (
    <Image
      src={product.cover.src}
      alt={product.cover.alt}
      width={product.cover.width}
      height={product.cover.height}
      sizes={sizes}
      className="h-full w-full rounded-md border border-[var(--color-ink)]/15 object-cover shadow-[var(--shadow-shot)]"
    />
  );
}

/** Screens for the flagship: one laid-out collage when wide, two phones when narrow. */
function FlagshipScreens({ product }: { product: ShopProduct }) {
  const { phones } = product;

  return (
    <>
      <div className="relative hidden aspect-[700/578] w-full [container-type:inline-size] lg:block">
        <div className="absolute top-0 left-0 h-[69.55%] w-[96%]">
          <Cover product={product} sizes="(min-width: 1024px) 672px, 1px" />
          <BoardPin className="left-[49.8%]" />
        </div>
        {phones ? (
          <>
            <Phone
              screen={phones.wide[0]}
              sizes="(min-width: 1024px) 180px, 1px"
              className="absolute top-[32.5%] left-[45.7%] w-[25.7%]"
            />
            <Phone
              screen={phones.wide[1]}
              sizes="(min-width: 1024px) 180px, 1px"
              className="absolute top-[26.3%] left-[74.3%] w-[25.7%]"
            />
          </>
        ) : null}
      </div>

      <div className="mx-auto w-full max-w-sm lg:hidden">
        {phones ? (
          <div className="flex items-start gap-3.5">
            <Phone
              screen={phones.narrow[0]}
              sizes="(min-width: 1024px) 1px, 180px"
              className="min-w-0 flex-1"
            />
            <Phone
              screen={phones.narrow[1]}
              sizes="(min-width: 1024px) 1px, 180px"
              className="mt-5 min-w-0 flex-1"
            />
          </div>
        ) : (
          <div className="aspect-[672/402]">
            <Cover product={product} sizes="(min-width: 1024px) 1px, 384px" />
          </div>
        )}
      </div>
    </>
  );
}

function Flagship({ product }: { product: ShopProduct }) {
  const headingId = `shop-${product.id}`;

  return (
    <PaperSheet>
      <article
        aria-labelledby={headingId}
        className="flex flex-col gap-6 p-6 lg:grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-0 lg:pt-12 lg:pr-3 lg:pb-[22px] lg:pl-12"
      >
        <div className="lg:col-start-1 lg:row-start-1 lg:pt-2.5">
          <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2 lg:flex-nowrap">
            <h3
              id={headingId}
              className="text-[3.25rem] leading-[1.2] font-bold tracking-[-0.035em] text-[var(--color-ink-deep)] lg:text-[4.5rem]"
            >
              {product.name}
            </h3>
            {product.badge ? (
              <p className="shrink-0 -rotate-4 bg-[var(--color-peach)] px-2.5 py-1 font-hand text-lg text-[var(--color-ink)] lg:text-[1.375rem]">
                {product.badge}
              </p>
            ) : null}
          </div>
          <p className="mt-3 text-[1.75rem] leading-[34px] font-semibold tracking-[-0.025em] text-[var(--color-ink)] lg:mt-5 lg:text-[2.125rem] lg:leading-[41px]">
            {product.tagline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p className="mt-3 text-base leading-[25px] text-[var(--color-ink-muted)] lg:mt-[18px] lg:text-lg lg:leading-7">
            {product.pitch.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <FlagshipScreens product={product} />
        </div>

        <div className="lg:col-start-1 lg:row-start-2 lg:pt-7">
          <ProductLink
            product={product}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--color-ink-deep)] px-5 text-[0.9375rem] font-semibold text-white transition-transform hover:-translate-y-0.5 lg:inline-flex lg:h-11 lg:w-auto"
          />
          <ProductApps
            product={product}
            className="mt-3 justify-center text-center lg:justify-start lg:text-left"
          />
          {product.note ? (
            <p className="mx-auto mt-4 max-w-80 text-center text-sm leading-[22px] text-[var(--color-ink-subtle)] lg:mx-0 lg:mt-9 lg:border-t lg:border-[var(--color-ink)]/15 lg:pt-[18px] lg:text-left">
              {product.note}
            </p>
          ) : null}
        </div>
      </article>
    </PaperSheet>
  );
}

/** A smaller window, used when two products share the row and for the shelf. */
function ProductWindow({ product }: { product: ShopProduct }) {
  const headingId = `shop-${product.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className="flex flex-col rounded-md bg-[var(--color-paper)] p-4 shadow-[var(--shadow-sheet)] sm:p-6"
    >
      <div className="aspect-[516/309]">
        <Cover product={product} sizes="(min-width: 768px) 520px, 92vw" />
      </div>
      <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3
          id={headingId}
          className="text-[2rem] leading-tight font-bold tracking-tight text-[var(--color-ink-deep)]"
        >
          {product.name}
        </h3>
        {product.badge ? (
          <p className="font-hand text-xl text-[var(--color-accent-ink)]">{product.badge}</p>
        ) : null}
      </div>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-[0.9375rem] text-[var(--color-ink-muted)]">
          {product.tagline.join(" ")}
        </p>
        <ProductLink
          product={product}
          className="inline-flex gap-1 text-[0.8125rem] font-semibold text-[var(--color-ink)] hover:text-[var(--color-accent-hover)]"
        />
      </div>
      <ProductApps product={product} className="mt-2" />
      {product.note ? (
        <p className="mt-auto pt-3 text-xs leading-5 text-[var(--color-ink-subtle)]">
          {product.note}
        </p>
      ) : null}
    </article>
  );
}

function ShopDisplay({ products }: { products: ShopProduct[] }) {
  const [flagship, ...rest] = products;
  if (!flagship) return null;

  if (products.length === 2) {
    return (
      <div className="grid gap-6 md:grid-cols-2">
        {products.map((product) => (
          <ProductWindow key={product.id} product={product} />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <Flagship product={flagship} />
      {rest.length > 0 ? (
        <div className={cn("grid gap-6 md:grid-cols-2", rest.length > 2 && "lg:grid-cols-3")}>
          {rest.map((product) => (
            <ProductWindow key={product.id} product={product} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function ShopWindowSection() {
  if (shopProducts.length === 0) return null;

  return (
    <section
      id="shop"
      aria-labelledby="shop-heading"
      className="relative scroll-mt-24 animate-fade-up min-[1200px]:-mx-6"
    >
      <SectionHeading
        id="shop-heading"
        title="Shop"
        accent="window"
        size="lg"
        onMat
        trailing={
          <p className="ml-auto hidden font-hand text-[1.375rem] text-[var(--color-accent-on-mat)] sm:block">
            the things I make to sell
          </p>
        }
      />
      <ShopDisplay products={shopProducts} />
    </section>
  );
}
