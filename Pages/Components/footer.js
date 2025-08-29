export default function Footer() {
  return `
    <footer class="modern-footer animate-fade-in">
      <div class="container">
        <div class="categories modern-footer-section">
          <h2><i class="fas fa-tags"></i> Categories</h2>
          <ul>
            <li><a href="#" class="modern-footer-link"><i class="fas fa-female"></i> Women</a></li>
            <li><a href="#" class="modern-footer-link"><i class="fas fa-male"></i> Men</a></li>
            <li><a href="#" class="modern-footer-link"><i class="fas fa-shoe-prints"></i> Shoes</a></li>
            <li><a href="#" class="modern-footer-link"><i class="fas fa-clock"></i> Watches</a></li>
          </ul>
        </div>
        <div class="help modern-footer-section">
          <h2><i class="fas fa-question-circle"></i> Help</h2>
          <ul>
            <li><a href="#" class="modern-footer-link"><i class="fas fa-truck"></i> Track Order</a></li>
            <li><a href="#" class="modern-footer-link"><i class="fas fa-undo"></i> Returns</a></li>
            <li><a href="#" class="modern-footer-link"><i class="fas fa-shipping-fast"></i> Shipping</a></li>
            <li><a href="#" class="modern-footer-link"><i class="fas fa-info-circle"></i> FAQs</a></li>
          </ul>
        </div>
        <div class="contact modern-footer-section">
          <h2><i class="fas fa-envelope"></i> Get in Touch</h2>
          <p>
            Any questions? Let us know in store at 8th floor, 379 Hudson St, New
            York, NY 10018 or call us on (+1) 96 716 6879
          </p>
          <div class="icons modern-social-icons">
            <span class="social-icon">
              <i class="fa-brands fa-facebook"></i>
            </span>
            <span class="social-icon">
              <i class="fa-brands fa-facebook-messenger"></i>
            </span>
            <span class="social-icon">
              <i class="fa-brands fa-pinterest"></i>
            </span>
            <span class="social-icon">
              <i class="fa-brands fa-instagram"></i>
            </span>
            <span class="social-icon">
              <i class="fa-brands fa-twitter"></i>
            </span>
          </div>
        </div>
        <div class="newsLetter modern-footer-section">
          <h2><i class="fas fa-envelope-open"></i> Newsletter</h2>
          <p>Stay updated with our latest offers and products!</p>
          <div class="newsletter-form">
            <input type="email" placeholder="Enter your email" class="modern-input" />
            <button class="modern-subscribe-btn">
              <i class="fas fa-paper-plane"></i> Subscribe
            </button>
          </div>
        </div>
      </div>
      <div class="svgs modern-payment-methods">
        <span class="payment-icon">
          <i class="fa-brands fa-cc-visa"></i>
        </span>
        <span class="payment-icon">
          <i class="fa-solid fa-money-check"></i>
        </span>
        <span class="payment-icon">
          <i class="fa-solid fa-money-check-dollar"></i>
        </span>
        <span class="payment-icon">
          <i class="fa-brands fa-cc-mastercard"></i>
        </span>
        <span class="payment-icon">
          <i class="fa-brands fa-cc-paypal"></i>
        </span>
        <span class="payment-icon">
          <i class="fa-brands fa-cc-apple-pay"></i>
        </span>
      </div>
      <div class="copyright modern-copyright">
        <p>
          <i class="fas fa-code"></i> 
          Copyright &copy; 2025 All rights reserved | 
          <span class="gradient-text">Designed by Ahmed Hamad</span>
        </p>
      </div>
    </footer>
  `;
}
