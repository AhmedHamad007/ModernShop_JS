window.onscroll = function () {
  if (window.scrollY > 50) {
    document.getElementsByTagName("header")[0].classList.add("fixed");
  } else {
    document.getElementsByTagName("header")[0].classList.remove("fixed");
  }
};

export default function Header() {
  return `
    <header class="modern-header animate-fade-in">
      <div class="logo">
        <h2><a href="/" class="nav-link modern-logo">
          <span class="logo-text">Modern</span><span class="logo-accent">Store</span>
          <span class="logo-subtitle">by Ahmed Hamad</span>
        </a></h2>
      </div>
      <div id="menu" class="menu">
        <ul>
          <li><a href="/#/home" class="nav-link modern-nav-item"><i class="fas fa-home"></i> Home</a></li>
          <li><a href="/#/shop" class="nav-link modern-nav-item"><i class="fas fa-shopping-bag"></i> Shop</a></li>
          <li><a href="/#/features" class="nav-link modern-nav-item">
            <i class="fas fa-star"></i> Features<span class="badge modern-badge">HOT</span>
          </a></li>
          <li><a href="/#/blog" class="nav-link modern-nav-item"><i class="fas fa-blog"></i> Blog</a></li>
          <li><a href="/#/about" class="nav-link modern-nav-item"><i class="fas fa-info-circle"></i> About</a></li>
          <li><a href="/#/contact" class="nav-link modern-nav-item"><i class="fas fa-envelope"></i> Contact</a></li>
        </ul>
      </div>
      <div class="icons">
        <a class="cartBTN modern-cart-btn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            class="bi bi-cart3"
            viewBox="0 0 16 16"
          >
            <path
              d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.401l-9.397.472L4.415 11H13a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l.84 4.479 9.144-.459L13.89 4zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
            />
          </svg>
          <span class="cartCountSpan modern-cart-count" id="cartCount">0</span>
        </a>

        <a id="bars" class="modern-menu-toggle">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
            <path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/>
          </svg>
        </a>
      </div>

      <div class="sideBareContainer modern-sidebar">
        <div class="sideBare modern-sidebar-content">
          <div class="CartCaption modern-cart-header">
            <h2><i class="fas fa-shopping-cart"></i> YOUR CART</h2>
            <button class="cartCloseBtn modern-close-btn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
                <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" />
              </svg>
            </button>
          </div>
          <div class="listOfItem modern-cart-items" id="cartItems"></div>
          <div class="sideBareCheckOut modern-cart-checkout">
            <div class="TotalPrice modern-total-price"></div>
            <button class="checkOutBtn modern-checkout-btn" onclick="redirectToShop()">
              <i class="fas fa-credit-card"></i> CHECK OUT
            </button>
          </div>
        </div>
      </div>
    </header>
  `;
}
