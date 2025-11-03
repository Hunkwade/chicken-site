// Contact Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('contactFormMessage');

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
        formMessage.style.display = 'none';
        
        const formData = {
            name: document.getElementById('contactName').value.trim(),
            email: document.getElementById('contactEmail').value.trim(),
            phone: document.getElementById('contactPhone').value.trim(),
            subject: document.getElementById('contactSubject').value.trim(),
            message: document.getElementById('contactMessage').value.trim(),
            date: new Date().toISOString(),
            timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        };

        try {
            // Submit to Google Sheets
            await submitContactToGoogleSheets(formData);
            
            // Show success message
            formMessage.className = 'form-message success';
            formMessage.textContent = '✓ Thank you for your message! We will get back to you soon.';
            formMessage.style.display = 'block';
            
            // Reset form
            contactForm.reset();
            
            // Reset button after 2 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> <span>Send Message</span>';
            }, 2000);
            
            // Store in localStorage as backup
            const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
            contacts.push(formData);
            localStorage.setItem('contacts', JSON.stringify(contacts));
            
        } catch (error) {
            console.error('Error submitting contact form:', error);
            
            // Show error message
            formMessage.className = 'form-message error';
            formMessage.textContent = '✗ There was an error sending your message. Please try again or contact us directly.';
            formMessage.style.display = 'block';
            
            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> <span>Send Message</span>';
            
            // Still store in localStorage as backup
            const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
            contacts.push(formData);
            localStorage.setItem('contacts', JSON.stringify(contacts));
        }
    });

    // Submit to Google Sheets
    async function submitContactToGoogleSheets(data) {
        // Google Apps Script Web App URL
        // Replace this with your Google Apps Script deployment URL for contacts
        const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_CONTACT_URL';
        
        if (scriptURL === 'YOUR_GOOGLE_APPS_SCRIPT_CONTACT_URL') {
            // Fallback: Store in localStorage for now
            console.log('Contact form stored locally. Please set up Google Sheets integration.');
            // Return success to show user-friendly message
            return Promise.resolve();
        }

        try {
            const response = await fetch(scriptURL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    type: 'contact',
                    ...data
                })
            });
            
            // Note: no-cors mode doesn't allow reading response
            // The script should handle the submission
            return Promise.resolve();
            
        } catch (error) {
            // If Google Sheets fails, we'll store locally as backup (handled in catch block above)
            throw error;
        }
    }
});

