import styles from "./CountryDetailShimmer.module.css";

const CountryDetailShimmer = () => {
  return (
    <main>
      <div className={styles.container}>
        <span className={styles.backButton}></span>

        <div className={styles.countryDetails}>
          <div className={styles.flag}></div>

          <div className={styles.textContainer}>
            <div className={styles.title}></div>

            <div className={styles.textRow}></div>
            <div className={styles.textRow}></div>
            <div className={styles.textRow}></div>
            <div className={styles.textRow}></div>
            <div className={styles.textRow}></div>

            <div className={styles.border}></div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CountryDetailShimmer;
