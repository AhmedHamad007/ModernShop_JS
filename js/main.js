import Header from "../Pages/Components/header.js";
import Footer from "../Pages/Components/footer.js";
import Navbar from "../Pages/Components/navbar.js";
import HomePage from "../Pages/home.js";
import ShopPage from "../Pages/shop.js";
import FeaturesPage from "../Pages/features.js";
import BlogPage from "../Pages/blog.js";
import PostPage from "../Pages/post.js";
import AboutPage from "../Pages/about.js";
import ContactPage from "../Pages/contact.js";
import CartPage from "../Pages/cart.js";
import RegisterPage from "../Pages/register.js";
import LoginPage from "../Pages/login.js";
import ProfilePage from "../Pages/profile.js";
import ErrorPage from "../Pages/error.js";

const navbar = document.getElementById("nav");
const header = document.getElementById("header");
const rootElement = document.getElementById("root");
const footer = document.getElementById("footer");

// setup Initial Theme Content
navbar.innerHTML = Navbar();
header.innerHTML = Header();
rootElement.innerHTML = HomePage();
footer.innerHTML = Footer();

// Modern Animation Functions
function addScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements that should animate on scroll
  document.querySelectorAll('.modern-footer-section, .home-page .cards .card, .home-page .home-products').forEach(el => {
    observer.observe(el);
  });
}

function addParallaxEffect() {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.home-page .home-slider');
    
    parallaxElements.forEach(element => {
      const speed = 0.5;
      element.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

function addSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

function addHoverEffects() {
  // Add hover effects to cards
  document.querySelectorAll('.home-page .cards .card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
}

function addLoadingAnimation() {
  // Add loading animation to the page
  const loader = document.createElement('div');
  loader.className = 'page-loader';
  loader.innerHTML = `
    <div class="loader-content">
      <div class="loader-spinner"></div>
      <p>Loading ModernStore...</p>
    </div>
  `;
  
  document.body.appendChild(loader);
  
  // Remove loader after page loads
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.remove();
    }, 500);
  }, 1500);
}

function addTypingEffect() {
  const typingElements = document.querySelectorAll('.gradient-text');
  typingElements.forEach(element => {
    const text = element.textContent;
    element.textContent = '';
    element.style.borderRight = '2px solid var(--primary)';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      } else {
        element.style.borderRight = 'none';
      }
    };
    
    // Start typing effect when element is visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          typeWriter();
          observer.unobserve(entry.target);
        }
      });
    });
    
    observer.observe(element);
  });
}

function Navigation() {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const path = e.currentTarget.getAttribute("href");
      if (!path) return;
      window.location.hash = `#${path}`;
      window.history.pushState({}, "", path);
      Routing();
    });
  });
}

function Routing() {
  let pathname = window.location.hash.replace("#/", "/") || "/home";

  if (pathname === "/" || pathname === "/#" || pathname === "/#/") {
    pathname = "/#/home";
    window.history.replaceState({}, "", pathname);
  }

  const routes = {
    "/home": HomePage,
    "/shop": ShopPage,
    "/features": FeaturesPage,
    "/blog": BlogPage,
    "/post": PostPage,
    "/about": AboutPage,
    "/contact": ContactPage,
    "/cart": CartPage,
    "/profile": ProfilePage,
    "/register": RegisterPage,
    "/login": LoginPage,
  };

  // Handle dynamic (/post/:id) route
  const dynamicRoutePattern = /^\/post\/(\d+)$/;
  const match = pathname.match(dynamicRoutePattern);

  if (match) {
    rootElement.innerHTML = PostPage();
  } else if (routes[pathname]) {
    rootElement.innerHTML = routes[pathname]();

    Navigation();

    if (["/register", "/login"].includes(pathname)) {
      navbar.innerHTML = " ";
      header.innerHTML = " ";
      footer.innerHTML = " ";
    } else {
      navbar.innerHTML = Navbar();
      header.innerHTML = Header();
      footer.innerHTML = Footer();
    }
    
    // Re-initialize animations after route change
    setTimeout(() => {
      addScrollAnimations();
      addHoverEffects();
      addTypingEffect();
    }, 100);
  } else {
    rootElement.innerHTML = ErrorPage();
  }
}

// Listen for popstate to Handle Browser Navigation (back/forward buttons)
window.addEventListener("popstate", Routing);

// Listen for hashchange to Handle pathname changing
window.addEventListener("hashchange", function(){
  Routing();
});

window.addEventListener("load", function () {
  Routing();
  
  // Initialize modern features
  addScrollAnimations();
  addParallaxEffect();
  addSmoothScrolling();
  addHoverEffects();
  addLoadingAnimation();
  addTypingEffect();
  
  // Add CSS for loader
  const loaderStyles = `
    <style>
      .page-loader {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, var(--primary), var(--accent));
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
      }
      
      .loader-content {
        text-align: center;
        color: var(--white);
      }
      
      .loader-spinner {
        width: 50px;
        height: 50px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-top: 3px solid var(--white);
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto var(--spacing-4);
      }
      
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      
      .loader-content p {
        font-size: var(--font-size-lg);
        font-weight: 600;
        margin: 0;
      }
    </style>
  `;
  
  document.head.insertAdjacentHTML('beforeend', loaderStyles);
});