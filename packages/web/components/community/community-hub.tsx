"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  GitBranch,
  LifeBuoy,
  Link as LinkIcon,
  Mail,
  Send,
  Wrench,
  Activity,
  type LucideIcon,
} from "lucide-react";
import {
  CardGrid,
  Chip,
  FeatureCard,
  Section,
  SectionHead,
} from "@/components/ui/primitives";
import { localizedPath, type Locale } from "@/lib/i18n";
import { L, bi } from "@/lib/site/copy";
import {
  COMMUNITY_CHANNELS,
  COMMUNITY_RULES,
} from "@/lib/site/content/community";

const CHANNEL_ICONS: Record<string, LucideIcon> = {
  github: GitBranch,
  telegram: Send,
  email: Mail,
  inquiry: Mail,
  help: LifeBuoy,
  status: Activity,
  docs: BookOpen,
  workshop: Wrench,
};

export function CommunityHub({ locale }: { locale: Locale }) {
  return (
    <>
      <Section ariaLabelledBy="community-channels-title">
        <SectionHead
          index="01"
          id="community-channels-title"
          title={L(locale, bi("Every way in.", "Semua pintu masuk."))}
          lead={L(
            locale,
            bi(
              "Channels that are actually live, not dead links installed to look busy. If one does not exist, we say it does not exist.",
              "Kanal yang benar-benar aktif, bukan tautan mati yang dipasang untuk terlihat ramai. Kalau satu belum ada, kami bilang belum ada.",
            ),
          )}
          aside={L(locale, bi("CURATED", "DIKURASI"))}
        />
        <CardGrid
          cols={3}
          label={L(locale, bi("Community channels", "Kanal komunitas"))}
        >
          {COMMUNITY_CHANNELS.map((channel, index) => {
            const Icon = CHANNEL_ICONS[channel.id] ?? LinkIcon;
            return (
              <FeatureCard
                key={channel.id}
                index={String(index + 1).padStart(2, "0")}
                icon={<Icon size={18} aria-hidden="true" />}
                title={channel.name}
                description={<p>{L(locale, channel.description)}</p>}
                meta={
                  <>
                    <Chip tone="info">{L(locale, channel.audience)}</Chip>
                    {channel.badge ? (
                      <Chip tone="ok">{L(locale, channel.badge)}</Chip>
                    ) : null}
                  </>
                }
                actions={
                  channel.external ? (
                    <a
                      className="text-link"
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {L(locale, channel.label)}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      className="text-link"
                      href={localizedPath(
                        locale,
                        channel.href.replace(/^\/+/, ""),
                      )}
                    >
                      {L(locale, channel.label)}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  )
                }
              />
            );
          })}
        </CardGrid>
      </Section>

      <Section tone="surface" ariaLabelledBy="community-rules-title">
        <SectionHead
          index="02"
          id="community-rules-title"
          title={L(locale, bi("House rules.", "Aturan rumah."))}
          lead={L(
            locale,
            bi(
              "Four rules, printed on the door. Nothing hidden in a 40-page document.",
              "Empat aturan, dicetak di pintu. Nggak ada yang tersembunyi di dokumen 40 halaman.",
            ),
          )}
          aside={L(locale, bi("SHORT", "SINGKAT"))}
        />
        <div className="ent-rows">
          {COMMUNITY_RULES.map((rule, index) => (
            <article className="ent-row" key={rule.title.en}>
              <span className="ent-row-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="ent-row-title">{L(locale, rule.title)}</h3>
              <p className="ent-row-copy">{L(locale, rule.body)}</p>
              <span className="ent-row-end">
                <span className="ent-mono-note">
                  {L(locale, bi("RULE", "ATURAN"))}
                </span>
              </span>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
