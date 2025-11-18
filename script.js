// Valid credentials for login
const validCredentials = {
    email: 'tantriindriyani12345@gmail.com',
    password: '91tannn'
};

document.addEventListener('DOMContentLoaded', function() {
    // Toggle password visibility
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    });
    
    // Login form submission
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const emailError = document.getElementById('email-error');
        const passwordError = document.getElementById('password-error');
        
        // Reset error states
        document.getElementById('email').classList.remove('error');
        document.getElementById('password').classList.remove('error');
        emailError.style.display = 'none';
        passwordError.style.display = 'none';
        
        // Validate credentials
        let isValid = true;
        
        if (email !== validCredentials.email) {
            document.getElementById('email').classList.add('error');
            emailError.style.display = 'block';
            isValid = false;
        }
        
        if (password !== validCredentials.password) {
            document.getElementById('password').classList.add('error');
            passwordError.style.display = 'block';
            isValid = false;
        }
        
        if (isValid) {
            // Show loading state
            loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
            loginBtn.disabled = true;
            
            // Simulate login process
            setTimeout(() => {
                // Redirect to main page
                window.location.href = 'index_2.html';
            }, 1500);
        }
    });
});