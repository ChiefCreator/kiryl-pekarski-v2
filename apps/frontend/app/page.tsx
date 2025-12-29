import GooeyWrapper from "@/src/components/utils/GooeyWrapper/GooeyWrapper";
import Header from "./_components/Header/Header";

import MainSection from "./_components/sections/MainSection/MainSection";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <GooeyWrapper className={styles.headerWrapper}>
        <Header />
      </GooeyWrapper>

      <MainSection />
    </div>
  );
}
