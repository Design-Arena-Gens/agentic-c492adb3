import styles from './PlatformCards.module.css'

const platforms = [
  {
    id: 'sports',
    title: 'GAMTING SPORTS',
    description: 'Bet on your favorite sports with competitive odds, live betting, and instant settlements. Coverage of cricket, football, tennis, and 50+ sports.',
    url: 'https://gamting.com',
    gradient: 'var(--gradient-gold)',
    icon: '⚽',
    features: ['Live Betting', 'Best Odds', 'Instant Payouts'],
    color: '#ffd700'
  },
  {
    id: 'exchange',
    title: 'GAMTING EXCHANGE',
    description: 'Trade your bets like a pro with peer-to-peer betting exchange. Set your own odds, back or lay, and maximize your winning potential.',
    url: 'https://exchange.gamting.com',
    gradient: 'var(--gradient-green)',
    icon: '📊',
    features: ['P2P Betting', 'Custom Odds', 'Zero Commission'],
    color: '#00ff88'
  },
  {
    id: 'casino',
    title: 'GAMTING CASINO',
    description: 'Experience premium live casino action with real dealers. Enjoy blackjack, roulette, baccarat, and 1000+ slot games from top providers.',
    url: 'https://casino.gamting.com',
    gradient: 'var(--gradient-purple)',
    icon: '🎰',
    features: ['Live Dealers', '1000+ Games', 'Instant Wins'],
    color: '#8b5cf6'
  },
  {
    id: 'sportsbook',
    title: 'GAMTING SPORTSBOOK',
    description: 'Advanced sportsbook platform with in-depth stats, analytics, and specialized markets. Perfect for serious bettors who demand the best.',
    url: 'https://sportsbook1.gamting.com',
    gradient: 'var(--gradient-blue)',
    icon: '🏆',
    features: ['Expert Analysis', 'Advanced Stats', 'Special Markets'],
    color: '#0066ff'
  }
]

export default function PlatformCards() {
  return (
    <section className={styles.platforms}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Choose Your Platform</h2>
          <p className={styles.sectionSubtitle}>
            Four world-class platforms, one premium experience. Select your preferred betting style and start winning.
          </p>
        </div>

        <div className={styles.cardsGrid}>
          {platforms.map((platform, index) => (
            <article
              key={platform.id}
              className={styles.card}
              style={{
                animationDelay: `${index * 0.1}s`,
                '--card-color': platform.color
              } as React.CSSProperties}
            >
              <div className={styles.cardGlow}></div>

              <div className={styles.cardIcon}>{platform.icon}</div>

              <h3 className={styles.cardTitle}>{platform.title}</h3>

              <p className={styles.cardDescription}>{platform.description}</p>

              <div className={styles.cardFeatures}>
                {platform.features.map((feature) => (
                  <span key={feature} className={styles.feature}>
                    ✓ {feature}
                  </span>
                ))}
              </div>

              <a
                href={platform.url}
                className={styles.cardButton}
                aria-label={`Visit ${platform.title}`}
              >
                Enter Platform
                <span className={styles.buttonArrow}>→</span>
              </a>

              <div
                className={styles.cardBorder}
                style={{ background: platform.gradient }}
              ></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
