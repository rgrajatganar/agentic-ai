// Mobile menu toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const mobileMenu = document.getElementById('mobileMenu');
       
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });
       
        // Close mobile menu when clicking on a link
        const mobileLinks = document.querySelectorAll('.mobile-menu a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
       
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
               
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
               
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

// Popup functionality

  document.addEventListener("DOMContentLoaded", function () {
    const popup = document.getElementById("leadPopup");
    const closeBtn = document.getElementById("closePopup");
    const form = document.querySelector(".popup-form");

    let autoCloseTimer;
    let popupInterval;

    function showPopup() {
      popup.style.display = "flex";

      // Auto-close after 15s
      autoCloseTimer = setTimeout(() => {
        popup.style.display = "none";
      }, 15000);
    }

    function startPopupCycle() {
      popupInterval = setInterval(() => {
        if (!localStorage.getItem("formSubmitted")) {
          showPopup();
        }
      }, 5000); // every 60 sec (1 min)
    }

    // Show popup first after 10s
    setTimeout(() => {
      showPopup();
      startPopupCycle();
    }, 5000);

    // Close when clicking X
    closeBtn.addEventListener("click", () => {
      popup.style.display = "none";
      clearTimeout(autoCloseTimer);
    });

    // Stop auto-close when hovering
    popup.addEventListener("mouseenter", () => {
      clearTimeout(autoCloseTimer);
    });

    // Resume auto-close when leaving
    popup.addEventListener("mouseleave", () => {
      autoCloseTimer = setTimeout(() => {
        popup.style.display = "none";
      }, 5000);
    });

    // Mark form as submitted
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      localStorage.setItem("formSubmitted", "true");
      popup.style.display = "none";
      clearInterval(popupInterval); // stop reappearing
    });
  });

