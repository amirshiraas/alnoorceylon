/* ============================================
   AL-NOOR CHARITY ORGANIZATION - JAVASCRIPT
   ============================================
   This file contains JavaScript functionality for:
   - Contact form handling (index.html)
   - Smooth scrolling navigation
   - Mobile hamburger menu toggle
   ============================================ */

/* ============================================
   MOBILE HAMBURGER MENU
   ============================================
   Handles mobile navigation sidebar toggle
   Used on: All pages
   ============================================ */
function initHamburgerMenu() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileSidebar = document.getElementById('mobileSidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    if (!hamburgerBtn || !mobileSidebar) return;

    // Toggle sidebar on hamburger click
    hamburgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileSidebar.classList.toggle('active');
        sidebarOverlay.classList.toggle('active');
        
        // Animate hamburger lines
        const spans = hamburgerBtn.querySelectorAll('span');
        if (mobileSidebar.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(10px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close sidebar on overlay click
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileSidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            
            // Reset hamburger animation
            const spans = hamburgerBtn.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    }

    // Close sidebar when a link is clicked
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileSidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            
            // Reset hamburger animation
            const spans = hamburgerBtn.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // Close sidebar on window resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            mobileSidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            
            // Reset hamburger animation
            const spans = hamburgerBtn.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Initialize hamburger menu when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHamburgerMenu);
} else {
    initHamburgerMenu();
}

/* ============================================
   CONTACT FORM HANDLER
   ============================================
   Handles form submission on the contact section
   Used on: index.html
   ============================================ */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Opens the visitor's email app with the message addressed to Al-Noor
        const f = this.querySelectorAll('input, textarea');
        const body = `Name: ${f[0].value}\nEmail: ${f[1].value}\n\n${f[2].value}`;
        window.location.href = 'mailto:info@alnoorceylon.org?subject=' + encodeURIComponent('Website enquiry from ' + f[0].value) + '&body=' + encodeURIComponent(body);
        
        // Clear the form after submission
        this.reset();
    });
}

/* ============================================
   SMOOTH SCROLLING NAVIGATION
   ============================================
   Enables smooth scrolling for anchor links
   Used on: All pages
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

/* ============================================
   DONATION MODAL FUNCTIONALITY
   ============================================
   Handles donation form popup and auto-fill
   ============================================ */

// Project categories for dropdown
const projectCategories = [
    'Water Wells & Filters',
    'Housing & Reconditioning',
    'Orphanage Sponsoring',
    'Cow Donations & Sacrifices',
    'Health & Medical Aid',
    'Educational Projects',
    'Building Mosques',
    'Development Projects',
    'Social Projects'
];

// Initialize donation modal
function initDonationModal() {
    const modal = document.getElementById('donationModal');
    const closeBtn = document.querySelector('.donation-modal-close');
    const form = document.getElementById('donationForm');
    const categorySelect = document.getElementById('donationCategory');
    
    if (!modal) return;
    
    // Populate category dropdown
    if (categorySelect) {
        projectCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categorySelect.appendChild(option);
        });
    }
    
    // Close modal handlers
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Form submission
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                category: categorySelect.value,
                email: document.getElementById('donationEmail').value,
                amount: document.getElementById('donationAmount').value,
                currency: document.getElementById('donationCurrency').value
            };
            
            const body = `Project: ${formData.category}\nAmount: ${formData.currency} ${formData.amount}\nEmail: ${formData.email}\n\nI would like to make this donation. Please contact me with payment details.`;
            window.location.href = 'mailto:info@alnoorceylon.org?subject=' + encodeURIComponent('Donation pledge - ' + formData.category) + '&body=' + encodeURIComponent(body);
            alert(`Thank you for your donation!\n\nProject: ${formData.category}\nAmount: ${formData.currency} ${formData.amount}\nEmail: ${formData.email}\n\nWe will contact you shortly to complete the donation process.`);
            
            // Reset form and close modal
            form.reset();
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
}

// Function to open donation modal with category pre-filled
function openDonationModal(category = '') {
    const modal = document.getElementById('donationModal');
    const categorySelect = document.getElementById('donationCategory');
    
    if (modal && categorySelect) {
        // Pre-fill category if provided
        if (category) {
            categorySelect.value = category;
        }
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Focus on amount input
        const amountInput = document.getElementById('donationAmount');
        if (amountInput) {
            setTimeout(() => amountInput.focus(), 100);
        }
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDonationModal);
} else {
    initDonationModal();
}

// Make function globally available
window.openDonationModal = openDonationModal;