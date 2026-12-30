import { getLocale, getTranslator } from "@/lib/i18n/server";
import { languageAlternates } from "@/lib/i18n/locale";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Container } from "@/components/ui/container";
import styles from "@/features/archive/archive-detail.module.css";
import { ArchiveDetail } from "@/features/archive/archive-detail";
import { getArchiveEntryBySlug, getCuratedArchiveEntries } from "@/features/archive/archive-content";

type ArchiveDetailPageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  return getCuratedArchiveEntries().filter((entry) => entry.media.productionApproved).map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: ArchiveDetailPageProps): Promise<Metadata> {
  const locale = await getLocale();
  const tr = await getTranslator();
  const { slug } = await params;
  const entry = getArchiveEntryBySlug(slug);

  if (!entry || !entry.media.productionApproved) {
    return { title: tr("Archive record not found") };
  }

  return {
    alternates: languageAlternates(`/archive/${entry.slug}`, locale),
    title: `${entry.title} | Archive`,
    description: [tr(entry.description), tr(entry.collection), entry.year].filter(Boolean).join(" · "),
  };
}

export default async function ArchiveDetailPage({ params }: ArchiveDetailPageProps) {
  const { slug } = await params;
  const entry = getArchiveEntryBySlug(slug);

  if (!entry || !entry.media.productionApproved) {
    notFound();
  }

  return (
    <>
      <Header />
      <main id="main-content" className={styles.page}>
        <Container>
          <ArchiveDetail entry={entry} />
        </Container>
      </main>
      <Footer />
    </>
  );
}
