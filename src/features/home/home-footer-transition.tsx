import type { ReactNode } from "react";
import Image from "next/image";
import styles from "./home-footer-transition.module.css";

export function HomeFooterTransition({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className={styles.outro}>
      <div className={styles.track} data-home-footer-transition aria-hidden="true">
        <div className={styles.stage}>
          <div className={styles.scene}>
            <div className={styles.emblem}>
              <Image
                src="/brand/luminal-factory-logo-primary.png?v=gold-20261007"
                alt=""
                width={1024}
                height={1024}
                sizes="(max-width: 699px) 170px, 300px"
              />
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
