document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Navigation Scroll Progress & Sticky Nav
  // ==========================================
  const header = document.querySelector('header');
  const scrollProgressBar = document.querySelector('.scroll-progress-bar');
  const scrollTopBtn = document.querySelector('.scroll-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Progress Bar
    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${scrollPercent}%`;
    }

    // Scroll to Top visibility & Header transform
    if (scrollTop > 300) {
      scrollTopBtn?.classList.add('active');
    } else {
      scrollTopBtn?.classList.remove('active');
    }

    // Header styling on scroll
    if (scrollTop > 50) {
      header?.style.setProperty('box-shadow', 'var(--shadow-md)');
      header?.style.setProperty('background-color', 'rgba(255, 255, 255, 0.95)');
    } else {
      header?.style.setProperty('box-shadow', 'none');
      header?.style.setProperty('background-color', 'rgba(255, 255, 255, 0.85)');
    }
  });

  // Scroll to Top action
  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Mobile Menu Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  navToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
    navToggle.classList.toggle('active');
    // Simple mobile menu toggle animations
    if (navMenu?.classList.contains('active')) {
      navMenu.style.display = 'flex';
      navMenu.style.flexDirection = 'column';
      navMenu.style.position = 'absolute';
      navMenu.style.top = '4.5rem';
      navMenu.style.left = '0';
      navMenu.style.width = '100%';
      navMenu.style.backgroundColor = 'white';
      navMenu.style.padding = '2rem';
      navMenu.style.borderBottom = '1px solid var(--border-color)';
      navMenu.style.gap = '1.5rem';
      
      navToggle.querySelectorAll('span')[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      navToggle.querySelectorAll('span')[1].style.opacity = '0';
      navToggle.querySelectorAll('span')[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      navMenu.style.display = '';
      navToggle.querySelectorAll('span')[0].style.transform = 'none';
      navToggle.querySelectorAll('span')[1].style.opacity = '1';
      navToggle.querySelectorAll('span')[2].style.transform = 'none';
    }
  });

  // Close mobile menu when clicking a link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu?.classList.contains('active')) {
        navToggle?.click();
      }
    });
  });


  // ==========================================
  // 2. Interactive Timeline
  // ==========================================
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach(item => {
    const panel = item.querySelector('.timeline-panel');
    const dot = item.querySelector('.timeline-dot');
    
    const toggleActive = () => {
      // Toggle current panel details
      const isActive = item.classList.contains('active');
      
      // Close other panels
      timelineItems.forEach(i => i.classList.remove('active'));
      
      if (!isActive) {
        item.classList.add('active');
      }
    };

    panel?.addEventListener('click', toggleActive);
    dot?.addEventListener('click', toggleActive);
  });


  // ==========================================
  // 3. Image Gallery Lightbox Modal
  // ==========================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.querySelector('.lightbox-content');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');

  let currentGalleryIndex = 0;
  const galleryImagesData = Array.from(galleryItems).map(item => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-caption')?.textContent || '';
    return {
      src: img?.getAttribute('src') || img?.dataset.src || '',
      caption: caption
    };
  });

  const openLightbox = (index) => {
    currentGalleryIndex = index;
    const data = galleryImagesData[currentGalleryIndex];
    if (lightboxImg && lightboxCaption && data) {
      lightboxImg.src = data.src;
      lightboxCaption.textContent = data.caption;
      lightbox?.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeLightbox = () => {
    lightbox?.classList.remove('active');
    document.body.style.overflow = '';
  };

  const showNextImage = () => {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImagesData.length;
    openLightbox(currentGalleryIndex);
  };

  const showPrevImage = () => {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryImagesData.length) % galleryImagesData.length;
    openLightbox(currentGalleryIndex);
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxNext?.addEventListener('click', showNextImage);
  lightboxPrev?.addEventListener('click', showPrevImage);

  // Close when clicking outside content
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });


  // ==========================================
  // 4. Interactive Packing Checklist
  // ==========================================
  const checklistItems = document.querySelectorAll('.checklist-item');
  const barFill = document.querySelector('.checklist-bar-fill');
  const progressText = document.querySelector('.checklist-progress-text');

  const updateChecklistProgress = () => {
    const total = checklistItems.length;
    let checkedCount = 0;
    
    checklistItems.forEach(item => {
      const checkbox = item.querySelector('input[type="checkbox"]');
      if (checkbox?.checked) {
        checkedCount++;
        item.classList.add('checked');
      } else {
        item.classList.remove('checked');
      }
    });

    const percent = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
    if (barFill) barFill.style.width = `${percent}%`;
    if (progressText) progressText.textContent = `${percent}% Packed (${checkedCount}/${total})`;
  };

  checklistItems.forEach(item => {
    const checkbox = item.querySelector('input[type="checkbox"]');
    const itemId = checkbox?.id;
    
    // Load from local storage
    if (itemId) {
      const isChecked = localStorage.getItem(`checklist_${itemId}`) === 'true';
      if (checkbox) {
        checkbox.checked = isChecked;
      }
    }

    item.addEventListener('click', (e) => {
      // Prevent double triggers since click triggers checkbox label
      if (e.target.tagName !== 'INPUT') {
        if (checkbox) {
          checkbox.checked = !checkbox.checked;
          checkbox.dispatchEvent(new Event('change'));
        }
      }
    });

    checkbox?.addEventListener('change', () => {
      if (itemId) {
        localStorage.setItem(`checklist_${itemId}`, checkbox.checked.toString());
      }
      updateChecklistProgress();
    });
  });

  // Initial update
  updateChecklistProgress();


  // ==========================================
  // 5. Dynamic Budget Breakdown Tab Selector
  // ==========================================
  const budgetTabs = document.querySelectorAll('.budget-tab');
  const budgetTableBody = document.querySelector('.budget-table tbody');

  // Budget data mapping
  const budgetBreakdowns = {
    "1500": [
      { category: "Transportation", detail: "Local KSRTC bus fare, shared auto rides, or walk short distances", cost: "₹ 180" },
      { category: "Accommodation", detail: "Backpacker hostel shared dormitory bunk bed (off-peak rate)", cost: "₹ 550" },
      { category: "Food", detail: "Authentic local meals at family-run eateries (Thattu kada / local mess)", cost: "₹ 380" },
      { category: "Attractions", detail: "Public beach access, local temples, or free museum entry days", cost: "₹ 40" },
      { category: "Coffee Shops", detail: "Traditional hot filter coffee or ginger tea at roadside tea shops", cost: "₹ 50" },
      { category: "Shopping", detail: "Small souvenir fridge magnet or small local spice pouch", cost: "₹ 100" },
      { category: "Emergency Fund", detail: "Buffer kept aside for unexpected requirements", cost: "₹ 200" },
      { category: "Total Daily Budget", detail: "Perfect minimalist solo travelers experience", cost: "₹ 1,500" }
    ],
    "2500": [
      { category: "Transportation", detail: "Kochi Water Metro ferry ticket and occasional direct auto-rickshaws", cost: "₹ 320" },
      { category: "Accommodation", detail: "Comfortable hostel dorm bed or budget homestay room (shared bath)", cost: "₹ 800" },
      { category: "Food", detail: "Breakfast at a cafe, lunch at a local fish curry mess, dinner at a restaurant", cost: "₹ 620" },
      { category: "Attractions", detail: "Kochi Biennale entry ticket or Fort Kochi historic palace entry", cost: "₹ 250" },
      { category: "Coffee Shops", detail: "Premium specialty pour-over coffee or fresh tender coconut water", cost: "₹ 110" },
      { category: "Shopping", detail: "Local handloom cotton bag, post cards, or packaged banana chips", cost: "₹ 200" },
      { category: "Emergency Fund", detail: "Contingency buffer for medical, taxi, or phone top-up", cost: "₹ 200" },
      { category: "Total Daily Budget", detail: "Value-focused explorer comfortable budget", cost: "₹ 2,500" }
    ],
    "5000": [
      { category: "Transportation", detail: "Pre-paid AC taxi or direct app-cab booking for fast city commutes", cost: "₹ 950" },
      { category: "Accommodation", detail: "Charming heritage guesthouse private AC room with ensuite bathroom", cost: "₹ 1,800" },
      { category: "Food", detail: "Seafood lunch at seaside dining, premium dinner in a colonial courtyard", cost: "₹ 1,150" },
      { category: "Attractions", detail: "Kathakali evening art performance, guided cycling heritage walking tour", cost: "₹ 500" },
      { category: "Coffee Shops", detail: "Artisan specialty latte, home-baked cakes, or premium iced brews", cost: "₹ 200" },
      { category: "Shopping", detail: "Hand-crafted sandalwood souvenirs, local coir crafts, or organic tea boxes", cost: "₹ 200" },
      { category: "Emergency Fund", detail: "Flexible buffer for premium bookings or extra activities", cost: "₹ 200" },
      { category: "Total Daily Budget", detail: "Highly comfortable immersive solo traveler budget", cost: "₹ 5,000" }
    ],
    "8000": [
      { category: "Transportation", detail: "Private dedicated AC car rental with personal driver for day trips", cost: "₹ 1,800" },
      { category: "Accommodation", detail: "Premium luxury boutique retreat, ocean-front resort room, or eco-villa", cost: "₹ 3,500" },
      { category: "Food", detail: "Five-star gourmet dining, fresh seafood platters, and premium café bites", cost: "₹ 1,500" },
      { category: "Attractions", detail: "Exclusive private houseboat sunset backwater cruise, premium spice tour", cost: "₹ 650" },
      { category: "Coffee Shops", detail: "Premium high-tea sessions, gourmet desserts at high-end bakeries", cost: "₹ 250" },
      { category: "Shopping", detail: "A-grade pure Kanchipuram silk scarf, premium organic essential oils, spices", cost: "₹ 300" },
      { category: "Emergency Fund", detail: "Generous safety cushion for premium services or healthcare", cost: "₹ 0" },
      { category: "Total Daily Budget", detail: "Boutique, luxury-focused solo escape budget", cost: "₹ 8,000" }
    ]
  };

  const renderBudgetTable = (budgetValue) => {
    if (!budgetTableBody) return;
    
    const rows = budgetBreakdowns[budgetValue];
    if (!rows) return;

    budgetTableBody.innerHTML = '';
    
    rows.forEach(item => {
      const tr = document.createElement('tr');
      if (item.category.includes('Total')) {
        tr.classList.add('budget-highlight-row');
      }
      
      tr.innerHTML = `
        <td><strong>${item.category}</strong></td>
        <td>${item.detail}</td>
        <td><strong>${item.cost}</strong></td>
      `;
      budgetTableBody.appendChild(tr);
    });
  };

  budgetTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      budgetTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const value = tab.getAttribute('data-budget');
      if (value) {
        renderBudgetTable(value);
      }
    });
  });

  // Load first tab initially
  renderBudgetTable("2500");


  // ==========================================
  // 6. Travel Quote Carousel (Dots + Auto)
  // ==========================================
  const quoteItems = document.querySelectorAll('.quote-item');
  const quoteDots = document.querySelectorAll('.quote-dot');
  let currentQuoteIndex = 0;
  let quoteTimer = null;

  const showQuote = (index) => {
    quoteItems.forEach(item => item.classList.remove('active'));
    quoteDots.forEach(dot => dot.classList.remove('active'));

    quoteItems[index]?.classList.add('active');
    quoteDots[index]?.classList.add('active');
    currentQuoteIndex = index;
  };

  const startQuoteAutoPlay = () => {
    if (quoteTimer) clearInterval(quoteTimer);
    quoteTimer = setInterval(() => {
      const nextIndex = (currentQuoteIndex + 1) % quoteItems.length;
      showQuote(nextIndex);
    }, 6000);
  };

  quoteDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showQuote(index);
      startQuoteAutoPlay(); // Restart timer on manual change
    });
  });

  // Start Carousel if quotes exist
  if (quoteItems.length > 0) {
    showQuote(0);
    startQuoteAutoPlay();
  }


  // ==========================================
  // 7. Interactive Accordions (FAQs)
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all FAQs (optional - remove if you want multiple open at once)
      faqItems.forEach(f => f.classList.remove('active'));
      
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });


  // ==========================================
  // 8. Newsletter Validation & Submission
  // ==========================================
  const newsletterForm = document.querySelector('.newsletter-form');
  const newsletterInput = document.querySelector('.newsletter-input');
  const newsletterMessage = document.querySelector('.newsletter-message');

  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterInput?.value.trim();
    
    if (!email) {
      showMessage("Please enter a valid email address.", "error");
      return;
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showMessage("Invalid email format. Please check and try again.", "error");
      return;
    }

    // Success simulation
    showMessage("Success! Thank you for subscribing to my solo travel newsletter.", "success");
    if (newsletterInput) newsletterInput.value = '';
  });

  const showMessage = (text, type) => {
    if (!newsletterMessage) return;
    newsletterMessage.textContent = text;
    newsletterMessage.className = `newsletter-message ${type}`;
  };


  // ==========================================
  // 9. Intersection Observer (Scroll Reveal)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Trigger once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('active'));
  }
});
