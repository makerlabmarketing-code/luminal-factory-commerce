import { getTranslator } from "@/lib/i18n/server";
import { localeHref } from "@/lib/i18n/locale";
import Link from "@/lib/i18n/link";
import styles from "./raffle-discovery.module.css";
import type { RaffleListEntry, RaffleListResult } from "./raffle-list-service";
import { RaffleCover } from "./raffle-cover";
import { ShopMedia } from "@/features/shop/shop-media";
import { meowheDiscoveryStory } from "@/components/discovery/meowhe-story";
import { getCuratedArchiveEntries } from "@/features/archive/archive-content";
import Image from "next/image";
import { isRaffleEntryPresentationEnabled } from "./raffle-detail-service";
import type { ShopPresentationEntry } from "@/features/shop/shop-content";

const statusCopy: Record<RaffleListEntry["state"], string> = {
  open: "Entry window open", upcoming: "Upcoming", closed: "Entry window closed",
  completed: "Completed", cancelled: "Cancelled",
};

const releaseFallbackCopy = {
  disabled: {
    title: "Raffle listings are paused",
    description: "Explore the character through three colorways from our studio archive.",
  },
  empty: {
    title: "No announced releases",
    description: "No raffle releases are announced yet. Explore the Meowhe archive in the meantime.",
  },
  unavailable: {
    title: "Release information is unavailable",
    description: "Raffle release information is unavailable right now. You can still explore the Meowhe archive.",
  },
} as const;

export async function RaffleDiscovery({ releases, featuredMeowhe, locale }: Readonly<{
  releases: RaffleListResult;
  featuredMeowhe?: ShopPresentationEntry;
  locale: "vi" | "en";
}>) {
  const tr = await getTranslator();
  const canEnter = isRaffleEntryPresentationEnabled();
  const leadRelease = releases.state === "ready" ? releases.entries[0] : undefined;
  const fallback = releaseFallbackCopy[releases.state === "ready" ? "unavailable" : releases.state];
  const formatDate = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh",
  });
  const archivePortrait = getCuratedArchiveEntries().find(entry => entry.media.productionApproved);
  const featuredPhoto = featuredMeowhe?.media.type === "image" && featuredMeowhe.media.productionApproved
    ? featuredMeowhe.media
    : undefined;
  function releaseAction(release: RaffleListEntry, className: string) {
    const entryOpen = release.state === "open" && canEnter;
    const label = tr(entryOpen ? "Enter Raffle" : "View release");
    return (
      <Link className={className} href={`/raffle/${release.slug}${entryOpen ? "#raffle-entry" : ""}`} aria-label={`${label}: ${release.title}`}>
        {label}
      </Link>
    );
  }

  return (
    <section className="section" aria-labelledby="raffle-title">
      <div className={`section-heading ${styles.heading}`}>
        <h1 id="raffle-title" className="luminal-masked-heading">{tr("Raffle releases")}</h1>
      </div>
      <div className={`${styles.program} ${styles.programDiscovery}`}>
        <div className={styles.programStatus} data-raffle-release-status={releases.state}>
          {leadRelease ? (
            <>
              <p className="status-badge">{tr(statusCopy[leadRelease.state])}</p>
              <p className={styles.statusTitle}>{leadRelease.title}</p>
              {releaseAction(leadRelease, "button-link")}
              <a className="text-link" href="#announced-releases">{tr("Explore announced releases")}</a>
            </>
          ) : (
            <>
              <h2 className={styles.statusTitle}>{tr(fallback.title)}</h2>
              <p className={styles.statusDescription}>{tr(fallback.description)}</p>
              {releases.state === "unavailable" && <a className="button-link" href={localeHref("/raffle", locale)}>{tr("Reload release information")}</a>}
              <Link className={releases.state === "disabled" ? "button-link" : "text-link"} href="/archive">{tr("Explore Archive")}</Link>
            </>
          )}
        </div>
        <div className={styles.programTitle}>
          <h2>{featuredMeowhe?.title ?? "Meowhe"}</h2>
        </div>
        <div className={styles.programVisual}>
          {featuredPhoto ? (
            <div className={styles.programObject}>
              <ShopMedia media={featuredPhoto} sizes="(max-width: 700px) 80vw, 368px" />
            </div>
          ) : archivePortrait ? (
            <div className={styles.archivePortrait}>
              <Image src={archivePortrait.media.src} alt={tr(archivePortrait.media.alt)} fill sizes="(max-width: 700px) 80vw, 368px" fetchPriority="high" style={{ objectFit: "cover", objectPosition: archivePortrait.media.objectPosition ?? "center" }} />
              <span>{locale === "vi" ? "Ảnh từ bộ sưu tập" : "From the archive"}</span>
            </div>
          ) : (
            <span className={styles.programMark} aria-hidden="true" />
          )}
        </div>
        <div className={styles.programCopy}>
          <p>{meowheDiscoveryStory(featuredMeowhe, locale, "raffle")}</p>
        </div>
      </div>
      {leadRelease ? (
        <section aria-labelledby="announced-releases">
          <div className={styles.programAfter}>
            <h2 id="announced-releases">{locale === "vi" ? "Những đợt đã công bố" : "Announced releases"}</h2>
          </div>
          <ul className={styles.list}>
          {releases.entries.map(release => (
            <li className={styles.card} key={release.slug} data-luminal-bento-card>
              {release.media && <RaffleCover key={release.media.src} src={release.media.src} alt={release.media.alt || release.title} className={styles.cover} />}
              <span className="status-badge">{tr(statusCopy[release.state])}</span>
              <h2>{release.title}</h2>
              {release.summary && <p>{release.summary}</p>}
              {(release.opensAt || release.closesAt) && <dl>
                {release.opensAt && <><dt>{tr("Opens")}</dt><dd><time dateTime={release.opensAt}>{formatDate.format(new Date(release.opensAt))}</time></dd></>}
                {release.closesAt && <><dt>{tr("Closes")}</dt><dd><time dateTime={release.closesAt}>{formatDate.format(new Date(release.closesAt))}</time></dd></>}
                <dt>{tr("Time zone")}</dt><dd>Asia/Ho_Chi_Minh (UTC+7)</dd>
              </dl>}
              {releaseAction(release, "button-link button-secondary")}
            </li>
          ))}
          </ul>
          <div className={`actions ${styles.navigation}`}>
            <Link className="button-link button-secondary" href="/archive">{tr("Explore Archive")}</Link>
          </div>
        </section>
      ) : null}
    </section>
  );
}
