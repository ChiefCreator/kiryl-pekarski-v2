import GooeyWrapper from "@/src/components/utils/GooeyWrapper/GooeyWrapper";
import Header from "./_components/Header/Header";

import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <GooeyWrapper className={styles.headerWrapper}>
        <Header />
      </GooeyWrapper>

      <span className={styles.span}>Kiryl Pekarski</span>
    </div>
  );
}
