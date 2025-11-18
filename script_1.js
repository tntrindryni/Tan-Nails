document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const progressBar = document.querySelector('.progress-bar');
    const nextToStep2Btn = document.getElementById('nextToStep2');
    const backToStep1Btn = document.getElementById('backToStep1');
    const submitFormBtn = document.getElementById('submitForm');
    const registerForm = document.getElementById('registerForm');
    const goToLoginBtn = document.getElementById('goToLogin');
    
    // Toggle password visibility
    const togglePassword = document.getElementById('togglePassword');
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    });
    
    toggleConfirmPassword.addEventListener('click', function() {
        const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPasswordInput.setAttribute('type', type);
        this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    });
    
    // Form validation functions
    function validateFullname() {
        const fullname = document.getElementById('fullname').value;
        const message = document.getElementById('fullname-message');
        
        if (fullname.length < 3) {
            showError('fullname', message, 'Nama lengkap minimal 3 karakter');
            return false;
        } else {
            showSuccess('fullname', message, 'Nama lengkap valid');
            return true;
        }
    }
    
    function validateEmail() {
        const email = document.getElementById('email').value;
        const message = document.getElementById('email-message');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            showError('email', message, 'Format email tidak valid');
            return false;
        } else {
            showSuccess('email', message, 'Email valid');
            return true;
        }
    }
    
    function validatePhone() {
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('phone-message');
        const phoneRegex = /^[0-9]{10,13}$/;
        
        if (!phoneRegex.test(phone)) {
            showError('phone', message, 'Nomor telepon harus 10-13 digit angka');
            return false;
        } else {
            showSuccess('phone', message, 'Nomor telepon valid');
            return true;
        }
    }
    
    function validateBirthdate() {
        const birthdate = document.getElementById('birthdate').value;
        const message = document.getElementById('birthdate-message');
        
        if (!birthdate) {
            showError('birthdate', message, 'Tanggal lahir harus diisi');
            return false;
        } else {
            const birthDate = new Date(birthdate);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            
            if (age < 13) {
                showError('birthdate', message, 'Anda harus berusia minimal 13 tahun');
                return false;
            } else {
                showSuccess('birthdate', message, 'Tanggal lahir valid');
                return true;
            }
        }
    }
    
    function validateUsername() {
        const username = document.getElementById('username').value;
        const message = document.getElementById('username-message');
        
        if (username.length < 4) {
            showError('username', message, 'Username minimal 3 karakter');
            return false;
        } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
            showError('username', message, 'Username hanya boleh mengandung huruf, angka, dan underscore');
            return false;
        } else {
            showSuccess('username', message, 'Username valid');
            return true;
        }
    }
    
    function validatePassword() {
        const password = document.getElementById('password').value;
        const message = document.getElementById('password-message');
        const strengthContainer = document.getElementById('password-strength');
        const strengthText = strengthContainer.querySelector('.strength-text');
        
        // Reset classes
        strengthContainer.className = 'password-strength';
        
        if (password.length < 8) {
            showError('password', message, 'Kata sandi minimal 9 karakter');
            strengthContainer.classList.add('strength-weak');
            strengthText.textContent = 'Kekuatan kata sandi: Lemah';
            return false;
        } else {
            // Check password strength
            let strength = 0;
            
            // Length check
            if (password.length >= 8) strength++;
            if (password.length >= 12) strength++;
            
            // Character variety check
            if (/[a-z]/.test(password)) strength++;
            if (/[A-Z]/.test(password)) strength++;
            if (/[0-9]/.test(password)) strength++;
            if (/[^a-zA-Z0-9]/.test(password)) strength++;
            
            // Apply strength classes
            if (strength <= 3) {
                strengthContainer.classList.add('strength-weak');
                strengthText.textContent = 'Kekuatan kata sandi: Lemah';
            } else if (strength <= 5) {
                strengthContainer.classList.add('strength-medium');
                strengthText.textContent = 'Kekuatan kata sandi: Sedang';
            } else {
                strengthContainer.classList.add('strength-strong');
                strengthText.textContent = 'Kekuatan kata sandi: Kuat';
            }
            
            showSuccess('password', message, 'Kata sandi valid');
            return true;
        }
    }
    
    function validateConfirmPassword() {
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const message = document.getElementById('confirm-password-message');
        
        if (confirmPassword !== password) {
            showError('confirm-password', message, 'Konfirmasi kata sandi tidak cocok');
            return false;
        } else {
            showSuccess('confirm-password', message, 'Konfirmasi kata sandi cocok');
            return true;
        }
    }
    
    function validateTerms() {
        const terms = document.getElementById('terms');
        
        if (!terms.checked) {
            terms.parentElement.style.color = 'var(--error)';
            return false;
        } else {
            terms.parentElement.style.color = '';
            return true;
        }
    }
    
    function showError(fieldId, messageElement, message) {
        document.getElementById(fieldId).classList.remove('success');
        document.getElementById(fieldId).classList.add('error');
        messageElement.textContent = message;
        messageElement.classList.remove('success');
        messageElement.classList.add('error');
    }
    
    function showSuccess(fieldId, messageElement, message) {
        document.getElementById(fieldId).classList.remove('error');
        document.getElementById(fieldId).classList.add('success');
        messageElement.textContent = message;
        messageElement.classList.remove('error');
        messageElement.classList.add('success');
    }
    
    // Step navigation
    nextToStep2Btn.addEventListener('click', function() {
        // Validate step 1
        const isFullnameValid = validateFullname();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isBirthdateValid = validateBirthdate();
        
        if (isFullnameValid && isEmailValid && isPhoneValid && isBirthdateValid) {
            // Move to step 2
            changeStep(2);
        }
    });
    
    backToStep1Btn.addEventListener('click', function() {
        changeStep(1);
    });
    
    // Form submission
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate step 2
        const isUsernameValid = validateUsername();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isTermsValid = validateTerms();
        
        if (isUsernameValid && isPasswordValid && isConfirmPasswordValid && isTermsValid) {
            // Show loading state
            submitFormBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
            submitFormBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                // Move to success step
                changeStep(3);
                
                // Reset button
                submitFormBtn.innerHTML = 'Daftar';
                submitFormBtn.disabled = false;
            }, 2000);
        }
    });
    
    // Go to login
    goToLoginBtn.addEventListener('click', function() {
        alert('Redirect ke halaman login...');
        // In a real application, you would redirect to login page
        // window.location.href = 'login.html';
    });
    
    // Real-time validation
    document.getElementById('fullname').addEventListener('blur', validateFullname);
    document.getElementById('email').addEventListener('blur', validateEmail);
    document.getElementById('phone').addEventListener('blur', validatePhone);
    document.getElementById('birthdate').addEventListener('change', validateBirthdate);
    document.getElementById('username').addEventListener('blur', validateUsername);
    document.getElementById('password').addEventListener('input', validatePassword);
    document.getElementById('confirm-password').addEventListener('blur', validateConfirmPassword);
    document.getElementById('terms').addEventListener('change', validateTerms);
    
    // Function to change steps
    function changeStep(stepNumber) {
        // Hide all steps
        steps.forEach(step => {
            step.classList.remove('active');
        });
        
        // Show current step
        document.getElementById(`step-${stepNumber}`).classList.add('active');
        
        // Update progress bar
        progressSteps.forEach(step => {
            step.classList.remove('active');
        });
        
        for (let i = 1; i <= stepNumber; i++) {
            document.querySelector(`.progress-step[data-step="${i}"]`).classList.add('active');
        }
        
        // Update progress bar fill
        const progressFill = progressBar.querySelector('::after') || progressBar;
        const width = ((stepNumber - 1) / (progressSteps.length - 1)) * 100;
        progressBar.style.setProperty('--progress-width', `${width}%`);
        
        // Update progress bar pseudo-element
        const afterStyle = document.createElement('style');
        afterStyle.innerHTML = `
            .progress-bar::after {
                width: ${width}% !important;
            }
        `;
        document.head.appendChild(afterStyle);
    }
    
    // Set minimum date for birthdate (13 years ago)
    const today = new Date();
    const minDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
    document.getElementById('birthdate').max = minDate.toISOString().split('T')[0];
});