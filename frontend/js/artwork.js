// Function to navigate to artwork page with ID (available globally)
function viewArtwork(id) {
    // Use hash-based routing to avoid server URL rewriting issues
    const url = `artwork.html#id=${id}`;
    console.log('Navigating to artwork:', id);
    console.log('URL:', url);
    window.location.href = url;
}

// Get URL parameters immediately (before DOMContentLoaded)
function getArtworkIdFromURL() {
    let artworkId = null;
    
    // Method 1: Check hash fragment first (primary method now)
    if (window.location.hash) {
        const hashMatch = window.location.hash.match(/[#&]id=([^&]+)/);
        if (hashMatch && hashMatch[1]) {
            artworkId = hashMatch[1];
        }
    }
    
    // Method 2: Standard URLSearchParams (fallback for direct links)
    if (!artworkId) {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            artworkId = urlParams.get('id');
        } catch (e) {
            console.warn('URLSearchParams failed:', e);
        }
    }
    
    // Method 3: Regex fallback - check full URL
    if (!artworkId) {
        const fullUrl = window.location.href;
        const match = fullUrl.match(/[?&#]id=([^&?#]+)/);
        if (match && match[1]) {
            artworkId = match[1];
        }
    }
    
    return artworkId;
}

document.addEventListener('DOMContentLoaded', async () => {
    // Get URL parameters - try multiple methods for compatibility
    let artworkId = getArtworkIdFromURL();
    
    // Debug logging
    console.log('=== ARTWORK PAGE DEBUG ===');
    console.log('Full URL:', window.location.href);
    console.log('Pathname:', window.location.pathname);
    console.log('Search params:', window.location.search);
    console.log('Hash:', window.location.hash);
    console.log('Extracted Artwork ID:', artworkId);
    console.log('========================');
    
    // Clean and validate artwork ID
    if (artworkId) {
        artworkId = artworkId.trim();
        // Remove any URL encoding or extra characters (safely)
        try {
            artworkId = decodeURIComponent(artworkId);
        } catch (e) {
            // If decode fails, use original value
            console.warn('Could not decode artwork ID, using as-is:', artworkId);
        }
    }
    
    // Validate artwork ID - must be a valid number
    const parsedId = artworkId ? parseInt(artworkId, 10) : NaN;
    if (!artworkId || artworkId === '' || isNaN(parsedId) || parsedId <= 0) {
        const container = document.getElementById('artwork-detail');
        // Show available artworks if no ID provided
        try {
            const res = await fetch(`${API_URL}/artworks`);
            const artworks = await res.json();
            
            if (artworks.length > 0) {
                container.innerHTML = `
                    <div class="col-12">
                        <div class="alert alert-info" role="alert">
                            <h4>Select an Artwork</h4>
                            <p>No artwork ID was provided. Please select an artwork below:</p>
                        </div>
                        <div class="row g-4 mt-2">
                            ${artworks.map(art => `
                                <div class="col-md-4">
                                    <div class="card h-100">
                                        <img src="http://localhost:5000${art.image_url}" class="card-img-top" alt="${art.title}" style="height: 200px; object-fit: cover;">
                                        <div class="card-body">
                                            <h5 class="card-title">${art.title}</h5>
                                            <p class="card-text text-truncate">${art.description || ''}</p>
                                            <p class="text-primary fw-bold">$${art.price}</p>
                                            <button class="btn btn-primary btn-sm" onclick="viewArtwork(${art.id})">View Details</button>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <div class="mt-4 text-center">
                            <a href="index.html" class="btn btn-outline-secondary">Back to Homepage</a>
                        </div>
                    </div>
                `;
            } else {
                container.innerHTML = `
                    <div class="col-12">
                        <div class="alert alert-warning" role="alert">
                            <h4>No Artwork Selected</h4>
                            <p>No valid artwork ID was provided in the URL.</p>
                            <p>Current URL: <code>${window.location.href}</code></p>
                            <p><a href="index.html" class="btn btn-primary">Go to Homepage</a></p>
                        </div>
                    </div>
                `;
            }
        } catch (err) {
            container.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-danger" role="alert">
                        <h4>Invalid Artwork ID</h4>
                        <p>No valid artwork ID was provided in the URL.</p>
                        <p>Please navigate from the <a href="index.html">homepage</a> to view artworks.</p>
                    </div>
                </div>
            `;
        }
        return;
    }
    
    // Store artworkId globally for use in other functions (store the cleaned, validated ID)
    window.artworkId = artworkId; // Already trimmed and validated above
    
    loadArtworkDetails();
    loadReviews();
});

async function loadArtworkDetails() {
    const artworkId = window.artworkId;
    if (!artworkId) return;
    
    try {
        const res = await fetch(`${API_URL}/artworks/${artworkId}`);
        if (!res.ok) {
            if (res.status === 404) {
                throw new Error('Artwork not found');
            }
            throw new Error('Failed to load artwork');
        }
        const art = await res.json();

        const container = document.getElementById('artwork-detail');
        const isBuyer = isLoggedIn() && getUser().role === 'buyer';

        container.innerHTML = `
            <div class="col-md-6">
                <img src="http://localhost:5000${art.image_url}" class="img-fluid rounded" alt="${art.title}">
            </div>
            <div class="col-md-6">
                <h2>${art.title}</h2>
                <p class="text-muted">By ${art.artist_name}</p>
                <h3 class="text-primary">$${art.price}</h3>
                <p>${art.description}</p>
                ${isBuyer ? `<button onclick="buyArtwork(${art.id})" class="btn btn-primary btn-lg">Buy Now</button>` : ''}
                ${!isLoggedIn() ? `<p><a href="login.html">Login</a> to buy.</p>` : ''}
            </div>
        `;
    } catch (err) {
        const container = document.getElementById('artwork-detail');
        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-warning" role="alert">
                    <h4>Artwork Not Found</h4>
                    <p>${err.message || 'The artwork you are looking for does not exist or has been removed.'}</p>
                    <p><a href="index.html" class="btn btn-primary">Browse Artworks</a></p>
                </div>
            </div>
        `;
    }
}

async function buyArtwork(id) {
    // First get artwork details to show artist payment info
    try {
        const artworkRes = await fetch(`${API_URL}/artworks/${id}`);
        if (!artworkRes.ok) {
            alert('Failed to load artwork details');
            return;
        }
        const artwork = await artworkRes.json();
        
        if (!artwork || !artwork.artist_payment_details) {
            alert('This artist has not set up payment details. Please contact support.');
            return;
        }
        
        const confirmMessage = `Confirm purchase of "${artwork.title}"?\n\nPrice: $${artwork.price}\nArtist: ${artwork.artist_name}\n\nYou will need to make payment via JazzCash after placing the order.`;
        if (!confirm(confirmMessage)) return;
        
        const res = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ artworkId: id })
        });
        
        if (res.ok) {
            const order = await res.json();
            const paymentMessage = `
Order Placed Successfully!

Order ID: #${order.id}
Artwork: ${order.artwork_title || artwork.title}
Price: $${order.artwork_price || artwork.price}
Artist: ${order.artist_name || artwork.artist_name}

PAYMENT INSTRUCTIONS:
Please make payment directly to the artist via JazzCash:
• JazzCash Account: ${order.artist_payment_details || artwork.artist_payment_details}
• Account Name: ${order.artist_name || artwork.artist_name}
• Amount: $${order.artwork_price || artwork.price}
• Include Order ID (#${order.id}) in payment reference

After payment, the artist will confirm and process your order.

You can view your orders in the Dashboard.
            `;
            alert(paymentMessage);
            window.location.href = 'dashboard.html';
        } else {
            const data = await res.json();
            alert(data.message || 'Purchase failed');
        }
    } catch (err) {
        alert('Error processing purchase');
        console.error(err);
    }
}

async function loadReviews() {
    const artworkId = window.artworkId;
    if (!artworkId) return;
    
    try {
        const res = await fetch(`${API_URL}/reviews/${artworkId}`);
        if (!res.ok) {
            console.error('Failed to load reviews');
            return;
        }
        const reviews = await res.json();
        const list = document.getElementById('reviews-list');
        
        if (reviews.length === 0) {
            list.innerHTML = '<p class="text-muted">No reviews yet.</p>';
        } else {
            list.innerHTML = reviews.map(r => `
                <div class="card mb-2">
                    <div class="card-body">
                        <div class="d-flex justify-content-between">
                            <strong>${r.reviewer_name}</strong>
                            <span class="text-warning">★ ${r.rating}</span>
                        </div>
                        <p class="mb-0">${r.comment}</p>
                        <small class="text-muted">${new Date(r.created_at).toLocaleDateString()}</small>
                    </div>
                </div>
            `).join('');
        }
    } catch (err) {
        console.error(err);
    }
}

const reviewForm = document.getElementById('review-form');
if (reviewForm) {
    if (isLoggedIn()) {
        reviewForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const rating = document.getElementById('rating').value;
            const comment = document.getElementById('comment').value;

            try {
                const artworkId = window.artworkId;
                if (!artworkId) {
                    alert('Invalid artwork ID');
                    return;
                }
                
                const res = await fetch(`${API_URL}/reviews`, {
                    method: 'POST',
                    headers: getAuthHeaders(),
                    body: JSON.stringify({ artworkId, rating, comment })
                });

                if (res.ok) {
                    location.reload();
                } else {
                    alert('Failed to post review');
                }
            } catch (err) {
                alert('Error posting review');
            }
        });
    } else {
        document.getElementById('review-section-auth').innerHTML = '<p>Please login to leave a review.</p>';
    }
}
