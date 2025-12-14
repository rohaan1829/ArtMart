document.addEventListener('DOMContentLoaded', async () => {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }

    const user = getUser();
    if (user.role !== 'artist') {
        window.location.href = 'dashboard.html';
        return;
    }

    loadOrders();
});

async function loadOrders() {
    try {
        console.log('Loading orders for artist...');
        console.log('API URL:', `${API_URL}/orders/artist`);
        console.log('Auth headers:', getAuthHeaders());
        
        const res = await fetch(`${API_URL}/orders/artist`, {
            headers: getAuthHeaders()
        });
        
        console.log('Response status:', res.status);
        console.log('Response ok:', res.ok);
        
        if (!res.ok) {
            let errorMessage = `HTTP ${res.status}: Failed to load orders`;
            try {
                const errorData = await res.json();
                errorMessage = errorData.message || errorMessage;
                console.error('Error response:', errorData);
            } catch (e) {
                console.error('Could not parse error response:', e);
            }
            throw new Error(errorMessage);
        }
        
        const orders = await res.json();
        console.log('Orders loaded:', orders);
        const container = document.getElementById('orders-container');
        
        if (orders.length === 0) {
            container.innerHTML = `
                <div class="alert alert-info">
                    <h5>No Orders Yet</h5>
                    <p>You haven't received any orders for your artworks yet.</p>
                    <a href="dashboard.html" class="btn btn-primary">Go to Dashboard</a>
                </div>
            `;
            return;
        }

        const user = getUser();
        const paymentInfo = user.payment_details ? `
            <div class="alert alert-info mb-4">
                <h5>Your Payment Details</h5>
                <p class="mb-0"><strong>JazzCash Account:</strong> ${user.payment_details}</p>
                <small class="text-muted">Buyers will send payments to this account. You'll receive payments here after confirming orders.</small>
            </div>
        ` : '';

        container.innerHTML = paymentInfo + `
            <div class="table-responsive">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Artwork</th>
                            <th>Buyer</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${orders.map(order => `
                            <tr>
                                <td>#${order.id}</td>
                                <td>
                                    <a href="artwork.html#id=${order.artwork_id}" style="text-decoration: none;">
                                        ${order.title}
                                    </a>
                                </td>
                                <td>${order.buyer_name}<br><small class="text-muted">${order.buyer_email}</small></td>
                                <td>$${order.price}</td>
                                <td>
                                    <span class="badge bg-${getStatusColor(order.status)}">${order.status.toUpperCase()}</span>
                                </td>
                                <td>${new Date(order.created_at).toLocaleDateString()}</td>
                                <td>
                                    ${getActionButtons(order)}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    } catch (err) {
        console.error('Error loading orders:', err);
        const container = document.getElementById('orders-container');
        container.innerHTML = `
            <div class="alert alert-danger">
                <h5>Error Loading Orders</h5>
                <p>${err.message || 'Failed to load orders'}</p>
                <p class="mb-0"><small>Please check the browser console for more details.</small></p>
            </div>
        `;
    }
}

function getStatusColor(status) {
    const colors = {
        'pending': 'warning',
        'paid': 'info',
        'delivered': 'success',
        'completed': 'success',
        'cancelled': 'danger'
    };
    return colors[status] || 'secondary';
}

function getActionButtons(order) {
    let buttons = '';
    
    if (order.status === 'pending') {
        buttons = `
            <button class="btn btn-sm btn-info" onclick="confirmPayment(${order.id})">
                Confirm Payment Received
            </button>
        `;
    } else if (order.status === 'paid') {
        buttons = `
            <button class="btn btn-sm btn-success" onclick="markAsDelivered(${order.id})">
                Mark as Delivered
            </button>
        `;
    } else if (order.status === 'delivered') {
        buttons = `
            <button class="btn btn-sm btn-primary" onclick="markAsCompleted(${order.id})">
                Mark as Completed
            </button>
        `;
    } else {
        buttons = '<span class="text-muted">No actions available</span>';
    }
    
    return buttons;
}

async function confirmPayment(orderId) {
    if (!confirm('Have you received payment from the buyer via JazzCash?\n\nClick OK to confirm payment received.')) {
        return;
    }
    
    try {
        const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
            method: 'PATCH',
            headers: getAuthHeaders(),
            body: JSON.stringify({ status: 'paid' })
        });
        
        if (res.ok) {
            alert('Payment confirmed! Order status updated to PAID.');
            loadOrders();
        } else {
            const data = await res.json();
            alert('Failed to update order: ' + (data.message || 'Unknown error'));
        }
    } catch (err) {
        alert('Error updating order status');
        console.error(err);
    }
}

async function markAsDelivered(orderId) {
    if (!confirm('Have you delivered the artwork to the buyer?\n\nClick OK to mark as delivered.')) {
        return;
    }
    
    try {
        const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
            method: 'PATCH',
            headers: getAuthHeaders(),
            body: JSON.stringify({ status: 'delivered' })
        });
        
        if (res.ok) {
            alert('Order marked as DELIVERED!');
            loadOrders();
        } else {
            const data = await res.json();
            alert('Failed to update order: ' + (data.message || 'Unknown error'));
        }
    } catch (err) {
        alert('Error updating order status');
        console.error(err);
    }
}

async function markAsCompleted(orderId) {
    if (!confirm('Mark this order as completed?\n\nThis will finalize the order.')) {
        return;
    }
    
    try {
        const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
            method: 'PATCH',
            headers: getAuthHeaders(),
            body: JSON.stringify({ status: 'completed' })
        });
        
        if (res.ok) {
            alert('Order marked as COMPLETED!');
            loadOrders();
        } else {
            const data = await res.json();
            alert('Failed to update order: ' + (data.message || 'Unknown error'));
        }
    } catch (err) {
        alert('Error updating order status');
        console.error(err);
    }
}

