// Function to navigate to artwork page with ID (available globally)
function viewArtwork(id) {
    // Use hash-based routing to avoid server URL rewriting issues
    const url = `artwork.html#id=${id}`;
    console.log('Navigating to artwork:', id, 'URL:', url);
    window.location.href = url;
}

document.addEventListener('DOMContentLoaded', async () => {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }

    const user = getUser();
    const dashboardContent = document.getElementById('dashboard-content');
    const welcomeMsg = document.getElementById('welcome-msg');
    
    welcomeMsg.textContent = `Welcome, ${user.name} (${user.role})`;

    if (user.role === 'artist') {
        loadArtistDashboard();
    } else {
        loadBuyerDashboard();
    }
});

async function loadArtistDashboard() {
    const container = document.getElementById('dashboard-content');
    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h3>My Artworks</h3>
            <button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#addArtworkModal">Add New Artwork</button>
        </div>
        <div id="artist-artworks" class="row g-4">Loading...</div>
    `;

    // Fetch all artworks and filter (Optimization: Backend should support filter, but scaffold uses client side for now)
    try {
        const res = await fetch(`${API_URL}/artworks`);
        const artworks = await res.json();
        const user = getUser();
        const myArtworks = artworks.filter(a => a.artist_id === user.id);

        const list = document.getElementById('artist-artworks');
        if (myArtworks.length === 0) {
            list.innerHTML = '<p>No artworks found.</p>';
            return;
        }

        list.innerHTML = myArtworks.map(art => `
            <div class="col-md-4">
                <div class="card h-100">
                    <img src="http://localhost:5000${art.image_url}" class="card-img-top" alt="${art.title}" style="cursor: pointer; height: 250px; object-fit: cover;" onclick="viewArtwork(${art.id})">
                    <div class="card-body">
                        <h5 class="card-title" style="cursor: pointer;" onclick="viewArtwork(${art.id})">${art.title}</h5>
                        <p class="card-text">${art.description}</p>
                        <p class="card-text text-primary font-weight-bold">$${art.price}</p>
                        <div class="d-flex gap-2">
                            <button class="btn btn-primary btn-sm" onclick="viewArtwork(${art.id})">View</button>
                            <button class="btn btn-danger btn-sm" onclick="deleteArtwork(${art.id})">Delete</button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (err) {
        console.error(err);
    }
}

async function loadBuyerDashboard() {
    const container = document.getElementById('dashboard-content');
    container.innerHTML = `
        <h3>My Orders</h3>
        <div id="buyer-orders" class="mt-3">Loading...</div>
    `;

    try {
        const res = await fetch(`${API_URL}/orders`, { headers: getAuthHeaders() });
        const orders = await res.json();
        
        const list = document.getElementById('buyer-orders');
        if (orders.length === 0) {
            list.innerHTML = '<p>No orders yet. <a href="index.html">Browse Artworks</a></p>';
            return;
        }

        list.innerHTML = `
            <div class="table-responsive">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Artwork</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${orders.map(order => `
                            <tr>
                                <td>#${order.id}</td>
                                <td>
                                    ${order.artwork_id ? `<span style="cursor: pointer; color: #0d6efd;" onclick="viewArtwork(${order.artwork_id})">${order.title}</span>` : order.title}
                                    ${order.status === 'pending' && order.artist_payment_details ? `
                                        <br><small class="text-muted d-block mt-1">
                                            <strong>Pay to:</strong> ${order.artist_name}<br>
                                            <strong>JazzCash:</strong> ${order.artist_payment_details}
                                        </small>
                                    ` : ''}
                                </td>
                                <td>$${order.price}</td>
                                <td><span class="badge bg-${getBuyerStatusColor(order.status)}">${order.status.toUpperCase()}</span></td>
                                <td>${new Date(order.created_at).toLocaleDateString()}</td>
                                <td>
                                    ${order.artwork_id ? `<button class="btn btn-sm btn-outline-primary" onclick="viewArtwork(${order.artwork_id})">View Artwork</button>` : '-'}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            ${orders.some(o => o.status === 'pending' && o.artist_payment_details) ? `
                <div class="alert alert-warning mt-4">
                    <h5>Payment Instructions for Pending Orders</h5>
                    <p><strong>Please make payment directly to each artist via JazzCash:</strong></p>
                    <ul>
                        <li>Send the exact amount shown in your order</li>
                        <li>Include your Order ID in the payment reference</li>
                        <li>Each artist has their own JazzCash account (shown in order details above)</li>
                    </ul>
                    <p class="mb-0"><small class="text-muted">After payment, the artist will confirm and process your order.</small></p>
                </div>
            ` : ''}
        `;
    } catch (err) {
        console.error(err);
    }
}

function getBuyerStatusColor(status) {
    const colors = {
        'pending': 'warning',
        'paid': 'info',
        'delivered': 'success',
        'completed': 'success',
        'cancelled': 'danger'
    };
    return colors[status] || 'secondary';
}

// Add Artwork Form
const addArtworkForm = document.getElementById('add-artwork-form');
if (addArtworkForm) {
    addArtworkForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        const price = document.getElementById('price').value;
        const image = document.getElementById('image').files[0];

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('price', price);
        formData.append('image', image);

        try {
            const res = await fetch(`${API_URL}/artworks`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${getToken()}` }, // No Content-Type for FormData
                body: formData
            });

            if (res.ok) {
                location.reload();
            } else {
                alert('Failed to add artwork');
            }
        } catch (err) {
            alert('Error adding artwork');
        }
    });
}

async function deleteArtwork(id) {
    if(!confirm('Are you sure?')) return;
    try {
        const res = await fetch(`${API_URL}/artworks/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });
        if (res.ok) location.reload();
        else alert('Failed to delete');
    } catch (err) {
        alert('Error deleting');
    }
}
