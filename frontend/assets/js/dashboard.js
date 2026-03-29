// API Base URL
const API_URL = 'http://localhost:5000/api';

// Get auth token
function getAuthToken() {
  return localStorage.getItem('authToken');
}

// Get user from localStorage
function getUser() {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
}

// Check if user is authenticated
function checkAuth() {
  const token = getAuthToken();
  if (!token) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

// Show alert message
function showAlert(message, type = 'info') {
  const container = document.getElementById('alertContainer');
  
  const iconMap = {
    success: 'fa-check-circle',
    danger: 'fa-exclamation-circle',
    warning: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  };
  
  const icon = iconMap[type] || 'fa-info-circle';
  
  const alertHtml = `
    <div class="alert alert-${type}">
      <i class="fas ${icon}"></i>
      <span>${message}</span>
      <button class="alert-close" onclick="this.parentElement.remove()">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;
  
  container.innerHTML = alertHtml;
  
  // Auto dismiss alert after 5 seconds
  setTimeout(() => {
    const alertElement = container.querySelector('.alert');
    if (alertElement) {
      alertElement.remove();
    }
  }, 5000);
}

// Load user profile
function loadUserProfile() {
  const user = getUser();
  if (user) {
    document.getElementById('userNameDisplay').textContent = user.name;
    document.getElementById('userRoleDisplay').textContent = user.role;
  }
}

// Load properties
async function loadProperties() {
  try {
    const token = getAuthToken();
    const response = await fetch(`${API_URL}/favourites/properties`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Failed to load properties');
    }

    const data = await response.json();
    const properties = data.properties;

    // Get user's favourites to check which are liked
    const favResponse = await fetch(`${API_URL}/favourites/my-favourites`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const favData = await favResponse.json();
    const favouriteIds = favData.favourites.map(fav => fav.id);

    const propertiesList = document.getElementById('propertiesList');
    
    if (properties.length === 0) {
      propertiesList.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon"><i class="fas fa-home"></i></div>
          <div class="empty-title">No Properties Available</div>
          <p class="empty-text">Check back soon for new listings!</p>
        </div>
      `;
      return;
    }

    propertiesList.innerHTML = properties.map(property => {
      const isFavourite = favouriteIds.includes(property.id);
      return `
        <div class="property-card">
          <div style="position: relative;">
            <img src="${property.image_url}" alt="${property.title}" class="property-image">
            ${isFavourite ? `<span class="property-badge"><i class="fas fa-heart"></i> Saved</span>` : ''}
          </div>
          <div class="property-content">
            <h3 class="property-title">${property.title}</h3>
            <p class="property-location"><i class="fas fa-map-marker-alt"></i> ${property.location}</p>
            <p class="property-price">Rs ${parseFloat(property.price).toLocaleString('en-IN')}</p>
            <p class="property-description">${property.description}</p>
            <div class="property-actions">
              ${isFavourite ? 
                `<button class="btn-action btn-remove" onclick="removeFavourite(${property.id})"><i class="fas fa-trash"></i> Remove</button>` :
                `<button class="btn-action btn-add" onclick="addFavourite(${property.id})"><i class="fas fa-heart"></i> Add</button>`
              }
            </div>
          </div>
        </div>
      `;
    }).join('');
  } catch (error) {
    console.error('Error loading properties:', error);
    document.getElementById('propertiesList').innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fas fa-exclamation-circle"></i></div>
        <div class="empty-title">Error Loading Properties</div>
        <p class="empty-text">Failed to load properties. Please try again.</p>
      </div>
    `;
  }
}

// Load favourites
async function loadFavourites() {
  try {
    const token = getAuthToken();
    const response = await fetch(`${API_URL}/favourites/my-favourites`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Failed to load favourites');
    }

    const data = await response.json();
    const favourites = data.favourites;

    // Update favorite count
    document.getElementById('favCount').textContent = favourites.length;

    const favouritesList = document.getElementById('favouritesList');
    
    if (favourites.length === 0) {
      favouritesList.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon"><i class="fas fa-bookmark"></i></div>
          <div class="empty-title">No Saved Properties</div>
          <p class="empty-text">Browse available properties and add your favorites!</p>
        </div>
      `;
      return;
    }

    favouritesList.innerHTML = favourites.map(property => `
      <div class="property-card">
        <div style="position: relative;">
          <img src="${property.image_url}" alt="${property.title}" class="property-image">
          <span class="property-badge"><i class="fas fa-heart"></i> Saved</span>
        </div>
        <div class="property-content">
          <h3 class="property-title">${property.title}</h3>
          <p class="property-location"><i class="fas fa-map-marker-alt"></i> ${property.location}</p>
          <p class="property-price">Rs ${parseFloat(property.price).toLocaleString('en-IN')}</p>
          <p class="property-description">${property.description}</p>
          <div class="property-actions">
            <button class="btn-action btn-remove" onclick="removeFavourite(${property.id})"><i class="fas fa-trash"></i> Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error loading favourites:', error);
    document.getElementById('favouritesList').innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fas fa-exclamation-circle"></i></div>
        <div class="empty-title">Error Loading Favorites</div>
        <p class="empty-text">Failed to load your favorites. Please try again.</p>
      </div>
    `;
  }
}

// Add to favourites
async function addFavourite(propertyId) {
  try {
    const token = getAuthToken();
    const response = await fetch(`${API_URL}/favourites/add`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ propertyId })
    });

    const data = await response.json();

    if (!response.ok) {
      showAlert(data.error || 'Failed to add favorite', 'danger');
      return;
    }

    showAlert('Property added to your favorites!', 'success');
    
    // Reload both lists
    setTimeout(() => {
      loadFavourites();
      loadProperties();
    }, 500);
  } catch (error) {
    console.error('Error adding favourite:', error);
    showAlert('An error occurred. Please try again.', 'danger');
  }
}

// Remove from favourites
async function removeFavourite(propertyId) {
  try {
    const token = getAuthToken();
    const response = await fetch(`${API_URL}/favourites/remove`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ propertyId })
    });

    const data = await response.json();

    if (!response.ok) {
      showAlert(data.error || 'Failed to remove favorite', 'danger');
      return;
    }

    showAlert('Property removed from your favorites!', 'success');
    
    // Reload both lists
    setTimeout(() => {
      loadFavourites();
      loadProperties();
    }, 500);
  } catch (error) {
    console.error('Error removing favourite:', error);
    showAlert('An error occurred. Please try again.', 'danger');
  }
}

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
  }
});

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
  if (checkAuth()) {
    loadUserProfile();
    loadFavourites();
    loadProperties();
    
    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
        
        // Remove active from all buttons and panes
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));
        
        // Add active to clicked button and corresponding pane
        button.classList.add('active');
        document.getElementById(tabName).classList.add('active');
      });
    });
  }
});
