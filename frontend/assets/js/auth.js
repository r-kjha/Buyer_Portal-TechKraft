// API Base URL
const API_URL = 'http://localhost:5000/api';

// Toggle between login and register forms
document.getElementById('toggleRegister').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('loginForm').parentElement.parentElement.style.display = 'none';
  document.getElementById('registerCard').style.display = 'block';
});

document.getElementById('toggleLogin').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('registerCard').style.display = 'none';
  document.getElementById('loginForm').parentElement.parentElement.style.display = 'block';
});

// Show alert message
function showAlert(message, type = 'info') {
  const isRegisterAlert = type.includes('register');
  const alertId = isRegisterAlert ? 'registerAlertContainer' : 'alertContainer';
  const container = document.getElementById(alertId);
  
  const alertType = type.replace('register-', '');
  const alertHtml = `
    <div class="alert alert-${alertType} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
  
  container.innerHTML = alertHtml;
  
  // Auto dismiss alert after 5 seconds
  setTimeout(() => {
    const alertElement = container.querySelector('.alert');
    if (alertElement) {
      const bsAlert = new bootstrap.Alert(alertElement);
      bsAlert.close();
    }
  }, 5000);
}

// Set loading state on button
function setButtonLoading(buttonId, isLoading) {
  const button = document.getElementById(buttonId);
  if (isLoading) {
    button.disabled = true;
    button.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Loading...';
  } else {
    button.disabled = false;
    button.innerHTML = buttonId === 'loginForm' ? 'Login' : buttonId.includes('register') ? 'Sign Up' : 'Login';
  }
}

// Get button from form
function getSubmitButton(formId) {
  const form = document.getElementById(formId);
  return form.querySelector('button[type="submit"]');
}

// Login Form Handler
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const loginButton = getSubmitButton('loginForm');
  const originalText = loginButton.innerHTML;

  try {
    // Show loading state
    loginButton.disabled = true;
    loginButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Loading...';

    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      // Restore button
      loginButton.disabled = false;
      loginButton.innerHTML = originalText;
      showAlert(data.error || 'Login failed', 'danger');
      return;
    }

    // Store token in localStorage
    localStorage.setItem('authToken', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    showAlert('Login successful! Redirecting...', 'success');

    // Redirect to dashboard after 1 second
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1000);
  } catch (error) {
    console.error('Login error:', error);
    // Restore button
    loginButton.disabled = false;
    loginButton.innerHTML = originalText;
    showAlert('An error occurred. Please try again.', 'danger');
  }
});

// Register Form Handler
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const registerButton = getSubmitButton('registerForm');
  const originalText = registerButton.innerHTML;

  if (password.length < 6) {
    showAlert('Password must be at least 6 characters', 'register-danger');
    return;
  }

  try {
    // Show loading state
    registerButton.disabled = true;
    registerButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Creating Account...';

    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      // Restore button
      registerButton.disabled = false;
      registerButton.innerHTML = originalText;
      showAlert(data.error || 'Registration failed', 'register-danger');
      return;
    }

    showAlert('Account created successfully! Please login.', 'register-success');

    // Reset form and switch to login
    document.getElementById('registerForm').reset();
    setTimeout(() => {
      registerButton.disabled = false;
      registerButton.innerHTML = originalText;
      document.getElementById('registerCard').style.display = 'none';
      document.getElementById('loginForm').parentElement.parentElement.style.display = 'block';
      document.getElementById('email').value = email;
    }, 1500);
  } catch (error) {
    console.error('Registration error:', error);
    // Restore button
    registerButton.disabled = false;
    registerButton.innerHTML = originalText;
    showAlert('An error occurred. Please try again.', 'register-danger');
  }
});
