import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <h3 className={styles.brandTitle}>GAMTING</h3>
            <p className={styles.brandTagline}>Your Ultimate Betting Destination</p>
            <p className={styles.brandDescription}>
              Experience world-class betting across sports, casino, exchange, and sportsbook platforms. Licensed, secure, and trusted by thousands of players worldwide.
            </p>
          </div>

          <div className={styles.footerLinks}>
            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Platforms</h4>
              <ul className={styles.linkList}>
                <li><a href="https://gamting.com">Gamting Sports</a></li>
                <li><a href="https://exchange.gamting.com">Gamting Exchange</a></li>
                <li><a href="https://casino.gamting.com">Gamting Casino</a></li>
                <li><a href="https://sportsbook1.gamting.com">Gamting Sportsbook</a></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Information</h4>
              <ul className={styles.linkList}>
                <li><a href="#">About Us</a></li>
                <li><a href="#">How It Works</a></li>
                <li><a href="#">Responsible Gaming</a></li>
                <li><a href="#">Affiliates</a></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Support</h4>
              <ul className={styles.linkList}>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Terms & Conditions</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.legalText}>
            <p>© {currentYear} Gamting. All rights reserved.</p>
            <p className={styles.disclaimer}>
              18+ only. Gamble responsibly. Gaming may be addictive. Please play within your limits.
            </p>
          </div>

          <div className={styles.paymentMethods}>
            <span className={styles.paymentLabel}>Accepted Payments:</span>
            <div className={styles.paymentIcons}>
              <span>💳</span>
              <span>🏦</span>
              <span>₿</span>
              <span>📱</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
