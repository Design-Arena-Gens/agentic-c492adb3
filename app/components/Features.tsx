import styles from './Features.module.css'

const features = [
  {
    icon: '🔒',
    title: 'Secure & Licensed',
    description: 'Bank-grade encryption and fully licensed platform ensuring your data and funds are completely safe.'
  },
  {
    icon: '⚡',
    title: 'Instant Withdrawals',
    description: 'Lightning-fast payouts processed within minutes. Your winnings, your way, right away.'
  },
  {
    icon: '📱',
    title: 'Mobile Optimized',
    description: 'Seamless experience across all devices. Bet anytime, anywhere with our responsive platform.'
  },
  {
    icon: '🎁',
    title: 'Exclusive Bonuses',
    description: 'Welcome bonuses, cashback offers, and VIP rewards. More value with every bet you place.'
  },
  {
    icon: '🌐',
    title: 'Multi-Currency Support',
    description: 'Bet in your preferred currency with support for 20+ currencies and crypto payments.'
  },
  {
    icon: '💬',
    title: '24/7 Live Support',
    description: 'Expert support team available round the clock to assist you via chat, email, or phone.'
  }
]

export default function Features() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Why Choose Gamting?</h2>
          <p className={styles.sectionSubtitle}>
            Industry-leading features designed to give you the ultimate betting experience
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={styles.featureCard}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.trustBadges}>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>✓</span>
            <span>SSL Encrypted</span>
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>✓</span>
            <span>Licensed Platform</span>
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>✓</span>
            <span>Fair Gaming</span>
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>✓</span>
            <span>Responsible Gaming</span>
          </div>
        </div>
      </div>
    </section>
  )
}
