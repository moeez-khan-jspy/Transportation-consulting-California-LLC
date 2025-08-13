// ------------------------------
// Global navigation behavior
// ------------------------------
(function () {
  // Wait for DOM to be fully loaded
  document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navContent = document.getElementById('navContent');

    if (mobileToggle && navMenu && navContent) {
      // Add click event listener
      mobileToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        navMenu.classList.toggle('active');
        navContent.classList.toggle('active');
        mobileToggle.classList.toggle('active');
      });

      // Add touch event listener for mobile
      mobileToggle.addEventListener('touchstart', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        navMenu.classList.toggle('active');
        navContent.classList.toggle('active');
        mobileToggle.classList.toggle('active');
      });
    }
  });
  
  // Fallback if DOMContentLoaded already fired
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navContent = document.getElementById('navContent');

  if (mobileToggle && navMenu && navContent) {
    mobileToggle.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      navMenu.classList.toggle('active');
      navContent.classList.toggle('active');
      mobileToggle.classList.toggle('active');
    });
  }

  // Close mobile menu when clicking on links
  document.addEventListener('click', function(e) {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navContent = document.getElementById('navContent');
    
    // Close mobile menu when clicking on navigation links
    if (e.target.tagName === 'A' && navContent && navContent.classList.contains('active')) {
      navContent.classList.remove('active');
      if (navMenu) navMenu.classList.remove('active');
      if (mobileToggle) mobileToggle.classList.remove('active');
    }
    
    // Close mobile menu when clicking outside
    if (navContent && navContent.classList.contains('active')) {
      if (!navContent.contains(e.target) && !mobileToggle.contains(e.target)) {
        navContent.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
        if (mobileToggle) mobileToggle.classList.remove('active');
      }
    }
  });

  // Smooth scroll for on‑page anchors
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href') || '';
      if (href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Dropdown open on tap (mobile)
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  dropdownToggles.forEach((toggle) => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = toggle.closest('.dropdown');
      if (parent) parent.classList.toggle('open');
    });
  });
})();

// ------------------------------
// Progress bar animation in logistics section
// ------------------------------
(function () {
  const logisticsSection = document.querySelector('.logistics-partner');
  if (!logisticsSection) return;

  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
  };

  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progressBars = entry.target.querySelectorAll('.progress-fill');
        progressBars.forEach((bar) => {
          const width = bar.getAttribute('data-width') || '0';
          bar.style.width = width + '%';
        });
      }
    });
  }, observerOptions);

  progressObserver.observe(logisticsSection);

  // Counter animation for statistics
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll('.stat-number');
        counters.forEach((counter) => {
          const raw = counter.textContent || '';
          const target = parseInt(raw.replace(/[^\d]/g, ''), 10);
          const suffix = raw.replace(/[\d\+]/g, '');
          let current = 0;
          const increment = Math.max(1, Math.ceil(target / 100));
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              counter.textContent = String(target) + suffix;
              clearInterval(timer);
            } else {
              counter.textContent = String(current) + suffix;
            }
          }, 20);
        });
      }
    });
  }, observerOptions);

  counterObserver.observe(logisticsSection);
})();

// ------------------------------
// Testimonials basic rotation
// ------------------------------
(function () {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const testimonials = [
    {
      text:
        "Northern Start Logistics Inc has completely transformed the way we handle our shipments. From pickup to delivery, everything is tracked, timely, and well-managed. We've been able to cut costs and reduce delays across the board",
      author: 'Matt Henry',
      position: 'Supply Chain Manager',
      image: '/placeholder.svg?height=60&width=60'
    },
    {
      text:
        'Working with Northern Start Logistics Inc has been a game-changer for our business. Their dedicated lanes program gave us the consistency we needed to grow our operations.',
      author: 'Sarah Johnson',
      position: 'Fleet Manager',
      image: '/placeholder.svg?height=60&width=60'
    },
    {
      text:
        'The team at Northern Start Logistics Inc goes above and beyond. Their support with TWIC cards and insurance made getting started so much easier than we expected.',
      author: 'Mike Rodriguez',
      position: 'Owner-Operator',
      image: '/placeholder.svg?height=60&width=60'
    }
  ];

  let current = 0;

  function updateTestimonial() {
    const data = testimonials[current];
    const testimonialText = document.querySelector('.testimonial-text h3');
    const authorName = document.querySelector('.author-info strong');
    const authorPosition = document.querySelector('.author-info span');
    const authorImage = document.querySelector('.author-image img');

    if (testimonialText) testimonialText.textContent = data.text;
    if (authorName) authorName.textContent = `— ${data.author}`;
    if (authorPosition) authorPosition.textContent = data.position;
    if (authorImage) authorImage.setAttribute('src', data.image);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      current = current === 0 ? testimonials.length - 1 : current - 1;
      updateTestimonial();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      current = current === testimonials.length - 1 ? 0 : current + 1;
      updateTestimonial();
    });
  }

  setInterval(() => {
    current = current === testimonials.length - 1 ? 0 : current + 1;
    updateTestimonial();
  }, 5000);
})();

// ------------------------------
// Navbar elevation on scroll
// ------------------------------
(function () {
  const navbarInner = document.querySelector('.navbar .container');
  if (!navbarInner) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) navbarInner.classList.add('elevated');
    else navbarInner.classList.remove('elevated');
  });
})();

// ------------------------------
// Lazy load images with data-src
// ------------------------------
(function () {
  const imageObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        const src = img.getAttribute('data-src');
        if (src) img.setAttribute('src', src);
        img.classList.remove('lazy');
        obs.unobserve(img);
      }
    });
  });

  const lazyImgs = document.querySelectorAll('img[data-src]');
  lazyImgs.forEach((img) => imageObserver.observe(img));
})();

// ------------------------------
// Scroll-to-top button
// ------------------------------
(function () {
  const button = document.createElement('button');
  button.innerHTML = '↑';
  button.className = 'scroll-to-top';
  button.style.cssText = [
    'position:fixed',
    'bottom:20px',
    'right:20px',
    'width:50px',
    'height:50px',
    'border-radius:50%','background:#1e3a8a','color:#fff','border:none',
    'font-size:20px','cursor:pointer','opacity:0','transition:opacity .3s','z-index:1000'
  ].join(';');

  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(button);

  window.addEventListener('scroll', () => {
    button.style.opacity = window.scrollY > 500 ? '1' : '0';
  });
})();

// Safety binder to ensure mobile navbar works on every page
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    const toggle = document.getElementById('mobileToggle');
    const navContent = document.getElementById('navContent');
    const navMenu = document.getElementById('navMenu');
    if(!toggle || !navContent || !navMenu) return;
    if(toggle.dataset.bound === '1') return;
    toggle.dataset.bound = '1';
    toggle.addEventListener('click', function(){
      navContent.classList.toggle('active');
      navMenu.classList.toggle('active');
      toggle.classList.toggle('active');
    });
    // Close menu when any link is clicked (works for hashes and normal links)
    navMenu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        navContent.classList.remove('active');
        navMenu.classList.remove('active');
        toggle.classList.remove('active');
      });
    });
    // Toggle Services dropdown on tap
    var serviceToggle = navMenu.querySelector('.dropdown-toggle');
    var serviceDropdown = serviceToggle ? serviceToggle.closest('.dropdown') : null;
    if(serviceToggle && serviceDropdown){
      serviceToggle.addEventListener('click', function(e){
        // Only prevent default/toggle when mobile menu is open
        if(navContent.classList.contains('active')){
          e.preventDefault();
          serviceDropdown.classList.toggle('open');
        }
      });
    }
  }, { once: true });
})();

// Generic counter animation for any .stat-number on the page (e.g., landing stats)
(function(){
  const nodes = document.querySelectorAll('.stat-number');
  if(!nodes.length) return;
  const io = new IntersectionObserver((entries, obs)=>{
    entries.forEach((entry)=>{
      if(!entry.isIntersecting) return;
      const el = entry.target;
      if(el.dataset.counted === '1') { obs.unobserve(el); return; }
      el.dataset.counted = '1';
      const raw = el.textContent || '';
      const target = parseInt(raw.replace(/[^\d]/g, ''), 10);
      const suffix = raw.replace(/[\d\+]/g, '');
      let current = 0;
      const inc = Math.max(1, Math.ceil(target/100));
      const timer = setInterval(()=>{
        current += inc;
        if(current >= target){ el.textContent = String(target) + suffix; clearInterval(timer); }
        else { el.textContent = String(current) + suffix; }
      }, 20);
      obs.unobserve(el);
    });
  },{threshold:0.4, rootMargin:'0px 0px -80px 0px'});
  nodes.forEach(n=>io.observe(n));
})();

// Flag page loaded
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});