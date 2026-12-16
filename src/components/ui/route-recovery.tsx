/* eslint-disable @next/next/no-html-link-for-pages -- Recovery links work when the app router or root layout has failed. */
import type { ReactNode } from "react";
import Image from "next/image";
import styles from "./route-recovery.module.css";

type RouteRecoveryProps = Readonly<{
  title: string;
  description: string;
  homeLabel: string;
  archiveLabel: string;
  status?: "404";
  retry?: ReactNode;
}>;

export function RouteRecovery({ title, description, homeLabel, archiveLabel, status, retry }: RouteRecoveryProps) {
  return (
    <main id="main-content" className={styles.recovery} aria-labelledby="recovery-title">
      <div className={styles.content}>
        <Image className={styles.logo} src="/brand/luminal-factory-logo-primary.png?v=gold-20261007"
          width={52} height={52} alt="Luminal Factory" unoptimized />
        {status && <p className={styles.status}>{status}</p>}
        <h1 id="recovery-title">{title}</h1>
        <p className={styles.description}>{description}</p>
        <div className={styles.actions}>
          {retry}
          <a className={retry ? styles.secondary : styles.primary} href="/en">{homeLabel}</a>
          <a className={styles.secondary} href="/en/archive">{archiveLabel}</a>
        </div>
      </div>
    </main>
  );
}
