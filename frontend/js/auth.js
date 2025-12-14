// Login Form
const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('error-msg');

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = 'dashboard.html';
      } else {
        errorMsg.textContent = data.message;
        errorMsg.style.display = 'block';
      }
    } catch (err) {
        errorMsg.textContent = 'Connection Error';
        errorMsg.style.display = 'block';
    }
  });
}

// Show/hide payment details based on role selection
const roleSelect = document.getElementById('role');
const paymentDetailsSection = document.getElementById('payment-details-section');
const paymentDetailsInput = document.getElementById('payment-details');

if (roleSelect && paymentDetailsSection) {
  roleSelect.addEventListener('change', (e) => {
    if (e.target.value === 'artist') {
      paymentDetailsSection.style.display = 'block';
      paymentDetailsInput.setAttribute('required', 'required');
    } else {
      paymentDetailsSection.style.display = 'none';
      paymentDetailsInput.removeAttribute('required');
      paymentDetailsInput.value = '';
    }
  });
}

// Register Form
const registerForm = document.getElementById('register-form');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    const paymentDetails = document.getElementById('payment-details').value.trim();
    const errorMsg = document.getElementById('error-msg');

    // Validate payment details for artists
    if (role === 'artist' && !paymentDetails) {
      errorMsg.textContent = 'Payment details are required for artists';
      errorMsg.style.display = 'block';
      return;
    }

    // Validate JazzCash format (basic validation)
    if (role === 'artist' && paymentDetails) {
      const jazzCashPattern = /^03\d{2}-?\d{7}$/;
      if (!jazzCashPattern.test(paymentDetails.replace(/-/g, ''))) {
        errorMsg.textContent = 'Please enter a valid JazzCash account number (e.g., 0300-1234567)';
        errorMsg.style.display = 'block';
        return;
      }
    }

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name, 
          email, 
          password, 
          role,
          paymentDetails: role === 'artist' ? paymentDetails : null
        })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = 'dashboard.html';
      } else {
        errorMsg.textContent = data.message;
        errorMsg.style.display = 'block';
      }
    } catch (err) {
        errorMsg.textContent = 'Connection Error';
        errorMsg.style.display = 'block';
    }
  });
}
