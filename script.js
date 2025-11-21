
// Navbar Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Toggle icon between bars and close
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-xmark');
    });
});

// Add to cart animation
document.querySelectorAll('.product-btn').forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();

        // Animation effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);

        // Update cart count
        const cartCount = document.querySelector('.cart-count');
        let count = parseInt(cartCount.textContent);
        count++;
        cartCount.textContent = count;

        // Pulse animation on cart
        cartCount.style.animation = 'none';
        setTimeout(() => {
            cartCount.style.animation = 'pulse 2s infinite';
        }, 10);
    });
});




// Filter functionality
document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', function () {
        // Update active tab
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');

        // Filter collections
        document.querySelectorAll('.collection-card').forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                // Add animation
                card.style.animation = 'fadeInUp 0.6s ease-out forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Collection card hover effects
document.querySelectorAll('.collection-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.zIndex = '10';
    });

    card.addEventListener('mouseleave', function () {
        this.style.zIndex = '1';
    });
});

// View collection button click
document.querySelectorAll('.collection-btn').forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();

        // Animation effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);

        // In a real app, this would navigate to the collection page
        const collectionName = this.closest('.collection-info').querySelector('.collection-name').textContent;
        alert(`Opening ${collectionName} collection!`);
    });
});



    // Countdown Timer
    function updateCountdown() {
      const days = document.getElementById('days');
      const hours = document.getElementById('hours');
      const minutes = document.getElementById('minutes');
      const seconds = document.getElementById('seconds');
      
      // Set the date we're counting down to (2 days from now)
      const countDownDate = new Date().getTime() + (2 * 24 * 60 * 60 * 1000);
      
      const now = new Date().getTime();
      const distance = countDownDate - now;
      
      // Time calculations
      const daysRemaining = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hoursRemaining = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutesRemaining = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const secondsRemaining = Math.floor((distance % (1000 * 60)) / 1000);
      
      // Display the result
      days.textContent = String(daysRemaining).padStart(2, '0');
      hours.textContent = String(hoursRemaining).padStart(2, '0');
      minutes.textContent = String(minutesRemaining).padStart(2, '0');
      seconds.textContent = String(secondsRemaining).padStart(2, '0');
    }
    
    // Flash Sale Timer
    function updateFlashSale() {
      const flashTimer = document.getElementById('flash-timer');
      
      // Set flash sale to end in 2 hours
      const flashEnd = new Date().getTime() + (2 * 60 * 60 * 1000);
      
      const now = new Date().getTime();
      const distance = flashEnd - now;
      
      // Time calculations
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      // Display the result
      flashTimer.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
    
    // Update timers every second
    setInterval(() => {
      updateCountdown();
      updateFlashSale();
    }, 1000);
    
    // Initialize timers
    updateCountdown();
    updateFlashSale();
    
    // Filter functionality
    document.querySelectorAll('.sale-category').forEach(category => {
      category.addEventListener('click', function() {
        // Update active category
        document.querySelectorAll('.sale-category').forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        
        const filter = this.getAttribute('data-category');
        
        // Filter products
        document.querySelectorAll('.sale-product').forEach(product => {
          if (filter === 'all' || product.getAttribute('data-category') === filter) {
            product.style.display = 'block';
            // Add animation
            product.style.animation = 'fadeInUp 0.6s ease-out forwards';
          } else {
            product.style.display = 'none';
          }
        });
      });
    });
    
    // Add to cart animation
    document.querySelectorAll('.sale-btn').forEach(button => {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Animation effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
          this.style.transform = '';
        }, 200);
        
        // In a real app, this would add the item to cart
        const productName = this.closest('.product-info').querySelector('.product-title').textContent;
        alert(`Added ${productName} to your cart!`);
      });
    });
    
    // Product hover effects
    document.querySelectorAll('.sale-product').forEach(product => {
      product.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
      });
      
      product.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
      });
    });