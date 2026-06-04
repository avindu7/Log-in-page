document.addEventListener('DOMContentLoaded', () => {
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const loginForm = document.getElementById('loginForm');
    const submitBtn = document.querySelector('.submit-btn');

    // Toggle Password Visibility
    togglePassword.addEventListener('click', function () {
        // Toggle the type attribute
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle the icon
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });

    // Form Submission with Loading Effect
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent actual form submission for demo
        
        const email = document.getElementById('email').value;
        const password = passwordInput.value;
        
        // Add loading state
        submitBtn.classList.add('loading');
        
        // Simulate an API call
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            
            // Simple validation feedback (in a real app, handle auth here)
            if(email && password) {
                // Success visual feedback
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #34d399)';
                submitBtn.innerHTML = '<span>Success!</span> <i class="fa-solid fa-check"></i>';
                
                setTimeout(() => {
                    // Reset button state
                    submitBtn.style.background = '';
                    submitBtn.innerHTML = '<span>Sign In</span> <i class="fa-solid fa-arrow-right"></i>';
                    loginForm.reset();
                }, 2000);
            }
        }, 1500);
    });

    // Add subtle ripple effect to inputs
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
});
