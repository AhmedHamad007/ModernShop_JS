export default function Navbar() {
  return `
    <nav class="modern-navbar animate-fade-in">
        <div class="posts">
            <p><i class="fas fa-star"></i> Welcome to ModernStore - Designed by <span class="gradient-text">Ahmed Hamad</span></p>
        </div>
        <div class="links">
            <ul>
                <li>
                <a href="#" class="nav-link-modern"><i class="fas fa-question-circle"></i> Help & FAQs</a>
                </li>
                <li>
                <a href="/#/profile" class="nav-link nav-link-modern"><i class="fas fa-user"></i> My Account</a>
                </li>
                <li class="language-selector">
                <i class="fas fa-globe"></i> EN
                </li>
                <li class="currency-selector">
                <i class="fas fa-dollar-sign"></i> USD
                </li>
            </ul>
        </div>
    </nav>
`;
}
