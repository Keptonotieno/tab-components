//Optional: Add custom JavaScript for enhanced functionality
        document.addEventListener('DOMContentLoaded', function() {
            // Add click tracking
            const tabs = document.querySelectorAll('[data-bs-toggle="tab"]');
            tabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    console.log('Tab clicked:', this.getAttribute('aria-controls'));
                });
            });

            // Form submission handler
            const contactForm = document.querySelector('.contact-form');
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    // Get form data
                    const formData = new FormData(this);
                    const firstName = document.getElementById('firstName').value;
                    const lastName = document.getElementById('lastName').value;
                    const email = document.getElementById('email').value;
                    const subject = document.getElementById('subject').value;
                    const message = document.getElementById('message').value;
                    
                    // Simple validation
                    if (!firstName || !lastName || !email || !message) {
                        alert('Please fill in all required fields.');
                        return;
                    }
                    
                    // Simulate form submission
                    const submitBtn = this.querySelector('button[type="submit"]');
                    const originalText = submitBtn.innerHTML;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
                    submitBtn.disabled = true;
                    
                    setTimeout(() => {
                        alert('Thank you for your message! We\'ll get back to you soon.');
                        this.reset();
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 2000);
                });
            }

            // Add smooth scrolling effect when tabs change
            const tabTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tab"]'));
            tabTriggerList.forEach(function(tabTrigger) {
                tabTrigger.addEventListener('shown.bs.tab', function(event) {
                    // Optional: Scroll to top of tab content
                    const targetTab = document.querySelector(event.target.getAttribute('data-bs-target'));
                    if (targetTab) {
                        targetTab.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            });
        });