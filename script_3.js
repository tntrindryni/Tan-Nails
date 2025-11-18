document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const progressBar = document.querySelector('.progress-bar');
    const nextToStep2Btn = document.getElementById('nextToStep2');
    const backToStep1Btn = document.getElementById('backToStep1');
    const nextToStep3Btn = document.getElementById('nextToStep3');
    const backToStep2Btn = document.getElementById('backToStep2');
    const submitBookingBtn = document.getElementById('submitBooking');
    const bookingForm = document.getElementById('bookingForm');
    
    // Variables
    let selectedServices = [];
    let selectedDesign = null;
    let selectedDesignPrice = 0;
    let selectedPayment = null;
    
    // Toggle service selection
    window.toggleService = function(element) {
        const checkbox = element.querySelector('.service-checkbox');
        const price = parseInt(checkbox.getAttribute('data-price'));
        const serviceName = element.querySelector('.service-name').textContent;
        
        if (checkbox.checked) {
            checkbox.checked = false;
            element.classList.remove('selected');
            selectedServices = selectedServices.filter(service => service.name !== serviceName);
        } else {
            checkbox.checked = true;
            element.classList.add('selected');
            selectedServices.push({ name: serviceName, price: price });
        }
    }
    
    // Select design
    window.selectDesign = function(element, designName, price) {
        // Hapus kelas selected dari semua opsi
        document.querySelectorAll('.design-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Tambahkan kelas selected ke opsi yang dipilih
        element.classList.add('selected');
        
        // Simpan data desain yang dipilih
        selectedDesign = designName;
        selectedDesignPrice = price;
        
        // Update summary jika di step 3
        if (document.getElementById('step-3').classList.contains('active')) {
            updateSummary();
        }
    }
    
    // Select payment method
    window.selectPayment = function(element) {
        // Remove selected class from all payment options
        document.querySelectorAll('.payment-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Add selected class to clicked option
        element.classList.add('selected');
        selectedPayment = element.querySelector('.payment-name').textContent;
    }
    
    // Update summary
    function updateSummary() {
        const fullname = document.getElementById('fullname').value;
        const bookingDate = document.getElementById('booking-date').value;
        const bookingTime = document.getElementById('booking-time').value;
        
        document.getElementById('summary-name').textContent = fullname;
        document.getElementById('summary-design').textContent = selectedDesign || '- Pilih desain -';
        
        if (bookingDate) {
            const date = new Date(bookingDate);
            const options = { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric'
            };
            document.getElementById('summary-date').textContent = date.toLocaleDateString('id-ID', options);
        }
        
        document.getElementById('summary-time').textContent = bookingTime || '- Pilih waktu -';
        
        document.getElementById('summary-design-price').textContent = `Rp ${selectedDesignPrice.toLocaleString()}`;
        document.getElementById('summary-total-price').textContent = `Rp ${selectedDesignPrice.toLocaleString()}`;
        
        // Update modal details
        document.getElementById('modal-name').textContent = fullname;
        document.getElementById('modal-design').textContent = selectedDesign;
        document.getElementById('modal-date').textContent = document.getElementById('summary-date').textContent;
        document.getElementById('modal-time').textContent = bookingTime;
        document.getElementById('modal-total').textContent = `Rp ${selectedDesignPrice.toLocaleString()}`;
        
        // Generate random booking code
        const bookingCode = `TN-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
        document.getElementById('modal-booking-code').textContent = bookingCode;
    }
    
    // Step navigation
    nextToStep2Btn.addEventListener('click', function() {
        // Validate step 1
        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const bookingDate = document.getElementById('booking-date').value;
        const bookingTime = document.getElementById('booking-time').value;
        
        if (!fullname || !email || !phone || !bookingDate || !bookingTime) {
            alert('Harap lengkapi semua data diri');
            return;
        }
        
        // Move to step 2
        changeStep(2);
    });
    
    backToStep1Btn.addEventListener('click', function() {
        changeStep(1);
    });
    
    nextToStep3Btn.addEventListener('click', function() {
        // Check if at least one service or design is selected
        if (selectedServices.length === 0 && !selectedDesign) {
            alert('Pilih setidaknya satu layanan atau desain');
            return;
        }
        
        // Move to step 3
        changeStep(3);
        updateSummary();
    });
    
    backToStep2Btn.addEventListener('click', function() {
        changeStep(2);
    });
    
    // Form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Check if payment method is selected
        if (!selectedPayment) {
            alert('Pilih metode pembayaran');
            return;
        }
        
        // Show loading state
        submitBookingBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
        submitBookingBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            // Update modal details
            updateSummary();
            
            // Show success modal
            document.getElementById('payment-modal').style.display = 'flex';
            
            // Reset button
            submitBookingBtn.innerHTML = 'Bayar Sekarang';
            submitBookingBtn.disabled = false;
        }, 1500);
    });
    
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
        const width = ((stepNumber - 1) / (progressSteps.length - 1)) * 100;
        
        // Update progress bar pseudo-element
        const afterStyle = document.createElement('style');
        afterStyle.innerHTML = `
            .progress-bar::after {
                width: ${width}% !important;
            }
        `;
        document.head.appendChild(afterStyle);
    }
    
    // Set minimum date for booking (today)
    const today = new Date();
    document.getElementById('booking-date').min = today.toISOString().split('T')[0];
});

// Close modal and redirect to main.html
function closeModal() {
    document.getElementById('payment-modal').style.display = 'none';
    // Redirect to main page after a short delay for better UX
    setTimeout(() => {
        window.location.href = 'index_2.html';
    }, 300);
}