import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { jsonLd } from "@/lib/site/seo";

/** Serializes structured data into a JSON-LD script tag for rich results. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
    />
  );
}

/**
 * Editorial page hero shared by every enterprise surface: mono kicker row,
 * oversized condensed headline with the signature Split-A accent on the final
 * line, and an optional supporting paragraph.
 */
export function PageHero({
  kicker,
  kickerRight,
  titleLines,
  accentLastLine = true,
  description,
  actions,
  dark = false,
  id,
  className,
}: {
  kicker: string;
  kickerRight?: string;
  titleLines: string[];
  accentLastLine?: boolean;
  description?: string;
  actions?: ReactNode;
  dark?: boolean;
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("page-intro", dark && "page-intro-dark", className)}
    >
      <div className="section-kicker">
        <span>{kicker}</span>
        {kickerRight ? <span>{kickerRight}</span> : null}
      </div>
      <h1>
        {titleLines.map((line, index) => (
          <span key={`${line}-${index}`}>
            {index > 0 ? <br /> : null}
            {accentLastLine && index === titleLines.length - 1 ? (
              <em className={dark ? undefined : "split-highlight"}>{line}</em>
            ) : (
              line
            )}
          </span>
        ))}
      </h1>
      {description ? <p>{description}</p> : null}
      {actions ? (
        <div className="page-hero-actions" role="group">
          {actions}
        </div>
      ) : null}
    </section>
  );
}

/** Section wrapper with the standard editorial rhythm. */
export function Section({
  children,
  id,
  tone = "paper",
  className,
  ariaLabel,
  ariaLabelledBy,
}: {
  children: ReactNode;
  id?: string;
  tone?: "paper" | "surface" | "ink" | "merah";
  className?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "ent-section",
        `ent-section--${tone}`,
        className,
      )}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
      {children}
    </section>
  );
}

/** Hairline-topped kicker row used above every section heading. */
export function SectionHead({
  index,
  title,
  lead,
  aside,
  as: Tag = "h2",
  id,
}: {
  index?: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
  as?: "h2" | "h3";
  id?: string;
}) {
  return (
    <header className="ent-head" id={id}>
      <div className="section-kicker">
        <span>{index ? `${index} · AVATAR` : "AVATAR"}</span>
        {aside ? <span>{aside}</span> : null}
      </div>
      <div className="ent-head-body">
        <Tag className="ent-head-title">{title}</Tag>
        {lead ? <p className="ent-head-lead">{lead}</p> : null}
      </div>
    </header>
  );
}

/**
 * Bento/feature card with the mechanical zero-radius language: 1px hairline,
 * optional index slot, hover lift, and a title/description pair.
 */
export function FeatureCard({
  index,
  title,
  description,
  meta,
  actions,
  icon,
  featured = false,
  href,
  as = "article",
  headingLevel = "h3",
}: {
  index?: string;
  title: string;
  description?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  icon?: ReactNode;
  featured?: boolean;
  href?: string;
  as?: "article" | "div" | "li";
  headingLevel?: "h2" | "h3" | "h4";
}) {
  const Tag = as;
  const Heading = headingLevel;
  const body = (
    <>
      <div className="ent-card-top">
        {icon ? (
          <span className="ent-card-icon" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        {index ? <span className="ent-card-index">{index}</span> : null}
      </div>
      <Heading className="ent-card-title">{title}</Heading>
      {description ? <div className="ent-card-desc">{description}</div> : null}
      {meta ? <div className="ent-card-meta">{meta}</div> : null}
      {actions ? <div className="ent-card-actions">{actions}</div> : null}
    </>
  );

  if (href) {
    return (
      <Tag className={`ent-card${featured ? " is-featured" : ""}`}>
        <a className="ent-card-hit" href={href}>
          {body}
        </a>
      </Tag>
    );
  }

  return (
    <Tag className={`ent-card${featured ? " is-featured" : ""}`}>{body}</Tag>
  );
}

/** Responsive grid for cards; `cols` sets the desktop track count. */
export function CardGrid({
  children,
  cols = 3,
  as: Tag = "div",
  label,
  className,
}: {
  children: ReactNode;
  cols?: 2 | 3 | 4;
  as?: "div" | "ul" | "ol";
  label?: string;
  className?: string;
}) {
  return (
    <Tag
      className={cn("ent-grid", `ent-grid--${cols}`, className)}
      aria-label={label}
    >
      {children}
    </Tag>
  );
}

/** Pill/label chip used for tags, statuses, and plan markers. */
export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "merah" | "ok" | "warn" | "info" | "accent";
  className?: string;
}) {
  return (
    <span className={cn("ent-chip", `ent-chip--${tone}`, className)}>
      {children}
    </span>
  );
}

/** Standard end-of-page call to action block. */
export function ClosingCta({
  kicker,
  title,
  copy,
  actions,
  tone = "ink",
}: {
  kicker?: string;
  title: string;
  copy?: string;
  actions?: ReactNode;
  tone?: "ink" | "merah" | "paper";
}) {
  return (
    <Section tone={tone} className="ent-cta">
      {kicker ? (
        <div className="section-kicker">
          <span>{kicker}</span>
          <span>06°S · WIB</span>
        </div>
      ) : null}
      <div className="ent-cta-body">
        <h2>{title}</h2>
        {copy ? <p>{copy}</p> : null}
        {actions ? <div className="ent-cta-actions">{actions}</div> : null}
      </div>
    </Section>
  );
}

/** Definition-list stat used in hero and status strips. */
export function StatCell({
  label,
  value,
  note,
}: {
  label: string;
  value: ReactNode;
  note?: string;
}) {
  return (
    <div className="ent-stat">
      <dt className="ent-stat-label">{label}</dt>
      <dd className="ent-stat-value">{value}</dd>
      {note ? <dd className="ent-stat-note">{note}</dd> : null}
    </div>
  );
}
