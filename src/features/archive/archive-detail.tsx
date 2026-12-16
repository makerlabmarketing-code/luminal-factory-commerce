import Image from "next/image";
import styles from "./archive-detail.module.css";
import { ArchiveImagePreview } from "./archive-image-preview";
import { ArchiveMedia } from "./archive-media";

import { getTranslator } from "@/lib/i18n/server";
import Link from "@/lib/i18n/link";
import { getCuratedArchiveEntries, type ArchivePresentationEntry } from "./archive-content";

type ArchiveDetailProps = Readonly<{
  entry: ArchivePresentationEntry;
}>;

export async function ArchiveDetail({ entry }: ArchiveDetailProps) {
  const tr = await getTranslator();
  const colorways = getCuratedArchiveEntries().filter(
    (record) => record.collection === entry.collection && record.media.productionApproved && !record.isPlaceholder,
  );
  return (
    <article aria-labelledby="archive-detail-title">
      <div className={styles.heading}>
        <div className={styles.headingMeta}>
          <p className="eyebrow">{tr("Studio archive")}{entry.year ? ` · ${entry.year}` : ""}</p>
          <Link className={styles.back} href="/archive#archive-records">{tr("← Quay lại Archive")}</Link>
        </div>
        <div>
          <h1 className={styles.title} id="archive-detail-title">{entry.title}</h1>
          <p className={styles.collection}>{tr(entry.collection)}</p>
        </div>
      </div>

      <div className={`archive-route-card ${styles.record}`}>
        {colorways.length > 1 && (
          <nav className={styles.colorways} aria-label={tr(entry.collection)}>
            <ul>
              {colorways.map((record) => {
                const content = (
                  <>
                    <Image src={record.media.src} width={40} height={40} alt="" style={{ objectPosition: record.media.objectPosition }} />
                    <span>{record.media.label}</span>
                  </>
                );
                return (
                  <li key={record.id}>
                    {record.id === entry.id
                      ? <span className={styles.colorway} aria-current="page">{content}</span>
                      : <Link className={styles.colorway} href={record.href}>{content}</Link>}
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
        <div className={styles.mediaColumn}>
          <ArchiveImagePreview
            src={entry.media.src}
            alt={tr(entry.media.alt)}
            openLabel={`${tr("View image")}: ${entry.title}`}
            dialogLabel={tr("Image preview")}
            closeLabel={tr("Đóng")}
          >
            <ArchiveMedia entry={entry} sizes="(max-width: 600px) calc(100vw - 2rem), 544px" aboveFold fit="contain" />
          </ArchiveImagePreview>
        </div>
        <div className={styles.copy}>
          <p className="eyebrow">{tr("Historical editorial record")}</p>
          <h2>{tr("Object details")}</h2>
          <p className={styles.story}>{tr(entry.story)}</p>
          <dl className={styles.facts}>
            {entry.facts.map((fact) => (
              <div key={fact.label}><dt>{tr(fact.label)}</dt><dd>{tr(fact.value)}</dd></div>
            ))}
            <div><dt>{tr("Collection")}</dt><dd>{tr(entry.collection)}</dd></div>
            {entry.year ? <div><dt>{tr("Year")}</dt><dd>{entry.year}</dd></div> : null}
            <div><dt>{tr("Material memory")}</dt><dd>{tr(entry.materialNote)}</dd></div>
          </dl>
        </div>
      </div>

      <section className={styles.history} aria-labelledby="archive-history-title">
          <h2 id="archive-history-title">{tr("From Lazy Factory to Luminal Factory")}</h2>
        <ul>
          {entry.historicalNotes.map((note) => (
            <li key={note}>{tr(note)}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
