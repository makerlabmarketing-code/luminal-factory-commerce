import Image from "next/image";
import type { ArchivePresentationEntry } from "./archive-content";
import { getTranslator } from "@/lib/i18n/server";

export async function ArchiveMedia({ entry, sizes, aboveFold = false, fit = "cover" }: Readonly<{
  entry: ArchivePresentationEntry;
  sizes: string;
  aboveFold?: boolean;
  fit?: "cover" | "contain";
}>) {
  const tr = await getTranslator();
  return <div className={`archive-media archive-media-${entry.media.tone}`}>
    <Image
      src={entry.media.src}
      alt={tr(entry.media.alt)}
      fill
      sizes={sizes}
      loading={aboveFold ? "eager" : "lazy"}
      fetchPriority={aboveFold ? "high" : undefined}
      style={{ objectFit: fit, objectPosition: entry.media.objectPosition ?? "center" }}
    />
  </div>;
}
