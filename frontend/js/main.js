const API_URL = 'http://localhost:5000/api';

function getToken() {
  return localStorage.getItem('token');
}

function getUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

function isLoggedIn() {
  return !!getToken();
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

function getAuthHeaders() {
  const token = getToken();
  return token ? { 
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    } : {
      'Content-Type': 'application/json'
    };
}

// Update UI based on auth state
function updateNav() {
  const navAuth = document.getElementById('nav-auth');
  if (!navAuth) return;

  if (isLoggedIn()) {
    const user = getUser();
    const ordersLink = user.role === 'artist' 
      ? '<li class="nav-item"><a class="nav-link" href="orders.html">Orders</a></li>'
      : '';
    navAuth.innerHTML = `
      <li class="nav-item"><a class="nav-link" href="dashboard.html">Dashboard</a></li>
      ${ordersLink}
      <li class="nav-item"><a class="nav-link" href="#" onclick="logout()">Logout (${user.name})</a></li>
    `;
  } else {
    navAuth.innerHTML = `
      <li class="nav-item"><a class="nav-link" href="login.html">Login</a></li>
      <li class="nav-item"><a class="nav-link" href="register.html">Register</a></li>
    `;
  }
}

document.addEventListener('DOMContentLoaded', updateNav);
