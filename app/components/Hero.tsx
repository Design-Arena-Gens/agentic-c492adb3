import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackground}>
        <div className={styles.gradientOverlay}></div>
      </div>

      <div className="container">
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            <span className={styles.titleMain}>Welcome to Gamting</span>
            <span className={styles.titleSub}>Your Ultimate Betting Destination</span>
          </h1>

          <p className={styles.heroDescription}>
            Experience world-class sports betting, live casino action, exchange betting, and comprehensive sportsbook—all in one premium platform. Join thousands of winners today.
          </p>

          <div className={styles.heroCta}>
            <button className={styles.ctaPrimary}>
              Get Started Now
            </button>
            <button className={styles.ctaSecondary}>
              Explore Platforms
            </button>
          </div>

          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <div className={styles.statNumber}>50K+</div>
              <div className={styles.statLabel}>Active Players</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>98%</div>
              <div className={styles.statLabel}>Payout Rate</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>Live Support</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>1000+</div>
              <div className={styles.statLabel}>Games & Events</div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.scrollArrow}></div>
      </div>
    </section>
  )
}
