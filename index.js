// Sample data with GUARANTEED working images
const products = [
    { 
        id: 1, 
        name: "Razer DeathAdder V3", 
        price: 89.99, 
        description: "Pro-grade optical mouse with 30K DPI sensor",
        image: "https://imgs.search.brave.com/IZsR3fwcC-CxMeydIgseWpQnQ7sznEfBpcg78bU4HCk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L2h1/UXRaRkhXcFRueFoz/WVptcmh4dzYuanBn"
    },
    { 
        id: 2, 
        name: "Pulsar V2 Pro (Prx Version)", 
        price: 99.99, 
        description: "Ultra-lightweight wireless gaming mouse",
        image: "https://imgs.search.brave.com/0VAgjYhMEH9tzy2_yzeumDbxUcwDR1UuogVaX7BLMv0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/cHVsc2FyLmdnL2Nk/bi9zaG9wL2ZpbGVz/L1B1bHNhcl9YMl92/M19QUlhfZWRpdGlv/bl9XaXJlbGVzc19n/YW1pbmdfbW91c2Vf/MDEuanBnP3Y9MTc0/NDg2MzM5OQ"
    },
    { 
        id: 3, 
        name: "Attack Shark X2", 
        price: 79.99, 
        description: "Wireless gaming mouse with dual sensors",
        image: "https://imgs.search.brave.com/0_t3oHiaZ-n0wQEKAJS840x2dnfF_h82WKtyQRgRRoQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/aG93LWlzLXRoZS1h/dHRhY2stc2hhcmst/eDMtc28tZ29vZC12/cy1zdXBlcmxpZ2h0/LTItMjAyNC12MC1z/Z2dlOGtqMW0yaGQx/LnBuZz93aWR0aD04/NDEmZm9ybWF0PXBu/ZyZhdXRvPXdlYnAm/cz03NTE0NTc4NzU5/ZTJmNmU3MzliZGVj/YTY1Y2NhMzAzNTkz/OTI3ZTU0"
    },
    { 
        id: 4, 
        name: "Lamzu Atlantis Mini Pro", 
        price: 129.99, 
        description: "Wireless gaming mouse with customizable side grips",
        image: "https://imgs.search.brave.com/IbkpvDXpvbxxbYuhei2wG5lb1A14K7jboXrmDj1gtP8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/emRuZXQuY29tL2Ev/aW1nLzIwMjIvMTEv/MTAvMmYzOGMxOTEt/YTNjZS00OWUzLTkz/ODctMWMxZDA3NzE3/YzlmL2xhbXp1LWF0/bGFudGlzLWxlZnQu/anBn"
    },
    { 
        id: 5, 
        name: "Razer Viper V2 Pro", 
        price: 129.99, 
        description: "Lightweight wireless gaming mouse with focus+ 30K optical sensor",
        image: "https://imgs.search.brave.com/6igqhysOLn_uPHpVH-HG2OzjeEAuz-W2OiFS8ZK-Ngs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMyLnJhemVyem9u/ZS5jb20vaW1hZ2Vz/L3BueC5hc3NldHMv/NDc0YTY4YmFlNTk5/Mzg3ZWI4NWU4ODRj/NDg0ZTljZTMvYW5n/bGVfMi53ZWJw"
    },
    ,{ 
        id: 6, 
        name: "Razer V3 Viper Hyper Speed", 
        price: 139.99, 
        description: "High-performance gaming mouse with 11 programmable buttons",
        image: "https://imgs.search.brave.com/mrpstppy-5GHTzARzo3M0NOMDrgtzefgwrWN_gdKtgQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5tbW9ycGcuY29t/L2ltYWdlcy9jb250/ZW50SW1hZ2VzLzM3/MjAyMy9WaXBlcl9W/M19IeXBlclNwZWVk/X1JlYXJfUmFpc2Uu/anBn"
    }

     ,{ 
        id: 7, 
        name: "G-WOLVES S2 PRO", 
        price: 149.99, 
        description: "High-performance gaming mouse with 11 programmable buttons",
        image: "https://shop.g-wolves.com/cdn/shop/files/1_9ebe9752-bfe9-472f-9937-4543279041f9.jpg?v=1700650033&width=800"
    }

    ,{ 
        id: 8, 
        name: "Zowie S2 D-2", 
        price: 89.99, 
        description: "High-performance gaming mouse with 11 programmable buttons",
        image: "https://imgs.search.brave.com/ypHjlL5uHdNJz7y_fZ9SERgDtiXRZhp0XtieJFthWC0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/em93aWUtZWMtY3ct/c2VyaWVzLW15LWNv/bXBsZXRlLXJldmll/dy12MC03Z2ltaWJx/ZWgycGIxLnBuZz93/aWR0aD00MDMyJmZv/cm1hdD1wbmcmYXV0/bz13ZWJwJnM9ODYw/ZDk4OGU1YmIwMDAz/ZGQwYjJhODM5ZWQ5/Y2NjNDE4OTYwY2Jm/Zg"
    }

    ,{ 
        id: 9, 
        name: "ROG KERIS II ACE", 
        price: 99.99, 
        description: "High-performance gaming mouse with 11 programmable buttons",
        image: "https://imgs.search.brave.com/0rsi1YEQqmembyfyzEfZilCVC94MZl0vGCDIB7hE85Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9vd2xn/YW1pbmcudm4vd3At/Y29udGVudC91cGxv/YWRzLzIwMjUvMDUv/Ni00LmpwZw"
    }


];

const users = [
    { id: 1, username: "admin", password: "admin123", role: "admin" },
    { id: 2, username: "staff", password: "staff123", role: "staff" },
    { id: 3, username: "customer", password: "customer123", role: "customer" },
    { id: 4, username: "john", password: "john123", role: "customer" }
];

// Application state
let currentUser = null;
let cart = [];
let orders = [];

// DOM Elements
const loginPage = document.getElementById('login-page');
const mainPage = document.getElementById('main-page');
const staffPage = document.getElementById('staff-page');
const adminPage = document.getElementById('admin-page');
const loginForm = document.getElementById('login-form');
const productsContainer = document.getElementById('products-container');
const cartContainer = document.getElementById('cart-container');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const ordersContainer = document.getElementById('orders-container');
const staffOrdersContainer = document.getElementById('staff-orders-container');
const adminProductsTable = document.getElementById('admin-products-table');
const adminUsersTable = document.getElementById('admin-users-table');
const checkoutSection = document.getElementById('checkout-section');
const checkoutItems = document.getElementById('checkout-items');
const checkoutTotal = document.getElementById('checkout-total');
const shippingForm = document.getElementById('shipping-form');
const orderConfirmationModal = document.getElementById('order-confirmation-modal');
const orderConfirmationContent = document.getElementById('order-confirmation-content');

// Enhanced image error handler
function handleImageError(img) {
    console.log('Image failed to load:', img.src);
    
    // Create a colored placeholder based on the product name
    const productName = img.alt || 'Product';
    const colors = {
        'Razer': 'FF0000',
        'Logitech': '0000FF', 
        'SteelSeries': 'FF6B00',
        'Corsair': 'FFFFFF',
        'Default': 'CCCCCC'
    };
    
    let color = colors.Default;
    if (productName.includes('Razer')) color = colors.Razer;
    else if (productName.includes('Logitech')) color = colors.Logitech;
    else if (productName.includes('SteelSeries')) color = colors.SteelSeries;
    else if (productName.includes('Corsair')) color = colors.Corsair;
    
    const text = productName.length > 15 ? productName.substring(0, 12) + '...' : productName;
    img.src = `https://via.placeholder.com/400x300/${color}/000000?text=${encodeURIComponent(text)}`;
    img.alt = `${productName} - Image not available`;
    
    // Add error styling
    img.classList.add('image-error');
}

// Initialize the application
function init() {
    // Set up event listeners
    loginForm.addEventListener('submit', handleLogin);
    
    // Main page navigation
    document.getElementById('home-link').addEventListener('click', () => showSection('home-section'));
    document.getElementById('cart-link').addEventListener('click', () => showSection('cart-section'));
    document.getElementById('orders-link').addEventListener('click', () => showSection('orders-section'));
    
    // Logout buttons
    document.getElementById('logout-btn').addEventListener('click', logout);
    document.getElementById('staff-logout-btn').addEventListener('click', logout);
    document.getElementById('admin-logout-btn').addEventListener('click', logout);
    
    // Checkout buttons
    document.getElementById('checkout-btn').addEventListener('click', proceedToCheckout);
    document.getElementById('back-to-cart-btn').addEventListener('click', () => showSection('cart-section'));
    document.getElementById('place-order-btn').addEventListener('click', placeOrder);
    
    // Modal buttons
    document.querySelector('.close-modal').addEventListener('click', () => {
        orderConfirmationModal.style.display = 'none';
    });
    document.getElementById('continue-shopping-btn').addEventListener('click', () => {
        orderConfirmationModal.style.display = 'none';
        showSection('home-section');
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === orderConfirmationModal) {
            orderConfirmationModal.style.display = 'none';
        }
    });
    
    // Admin tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            switchAdminTab(tabId);
        });
    });
    
    // Admin buttons
    document.getElementById('add-product-btn').addEventListener('click', showAddProductModal);
    document.getElementById('add-user-btn').addEventListener('click', showAddUserModal);
    
    // Render initial products
    renderProducts();
    
    console.log('Application initialized successfully!');
    console.log('Products loaded:', products.length);
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const userType = document.getElementById('user-type').value;
    
    // Find user in the users array
    const user = users.find(u => u.username === username && u.password === password && u.role === userType);
    
    if (user) {
        currentUser = user;
        
        // Hide login page and show appropriate page based on user role
        loginPage.classList.add('hidden');
        
        if (user.role === 'customer') {
            mainPage.classList.remove('hidden');
            document.getElementById('user-welcome').textContent = `Welcome, ${user.username}`;
            showSection('home-section');
        } else if (user.role === 'staff') {
            staffPage.classList.remove('hidden');
            document.getElementById('staff-welcome').textContent = `Welcome, ${user.username}`;
            renderStaffOrders();
        } else if (user.role === 'admin') {
            adminPage.classList.remove('hidden');
            document.getElementById('admin-welcome').textContent = `Welcome, ${user.username}`;
            renderAdminProducts();
            renderAdminUsers();
        }
    } else {
        alert('Invalid credentials. Please try again.');
    }
}

// Logout function
function logout() {
    currentUser = null;
    cart = [];
    
    // Hide all pages and show login page
    mainPage.classList.add('hidden');
    staffPage.classList.add('hidden');
    adminPage.classList.add('hidden');
    loginPage.classList.remove('hidden');
    
    // Reset login form
    loginForm.reset();
}

// Show specific section on main page
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show the requested section
    document.getElementById(sectionId).classList.remove('hidden');
    
    // If showing cart section, render the cart
    if (sectionId === 'cart-section') {
        renderCart();
    } else if (sectionId === 'orders-section') {
        renderOrders();
    }
}

// Render products on the main page
function renderProducts() {
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     onerror="handleImageError(this)"
                     loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-description">${product.description}</div>
                <button class="btn add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });
    
    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1,
                image: product.image
            });
        }
        
        updateCartCount();
        alert(`${product.name} added to cart!`);
    }
}

// Update cart count in the header
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Render cart items
function renderCart() {
    cartContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="text-center">Your cart is empty.</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-image">
                    <img src="${item.image}" 
                         alt="${item.name}" 
                         onerror="handleImageError(this)">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn decrease-btn" data-id="${item.id}">-</button>
                <input type="text" class="quantity-input" value="${item.quantity}" readonly>
                <button class="quantity-btn increase-btn" data-id="${item.id}">+</button>
                <button class="btn remove-btn" data-id="${item.id}" style="margin-left: 10px;">Remove</button>
            </div>
        `;
        
        cartContainer.appendChild(cartItem);
    });
    
    cartTotal.textContent = total.toFixed(2);
    
    // Add event listeners to quantity buttons
    document.querySelectorAll('.increase-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            updateCartQuantity(productId, 1);
        });
    });
    
    document.querySelectorAll('.decrease-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            updateCartQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Update quantity of an item in the cart
function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            renderCart();
        }
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add some products before checking out.');
        return;
    }
    
    // Render checkout items
    renderCheckoutItems();
    
    // Show checkout section
    showSection('checkout-section');
}

// Render checkout items
function renderCheckoutItems() {
    checkoutItems.innerHTML = '';
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const checkoutItem = document.createElement('div');
        checkoutItem.className = 'checkout-item';
        
        checkoutItem.innerHTML = `
            <div>${item.name} x ${item.quantity}</div>
            <div>$${itemTotal.toFixed(2)}</div>
        `;
        
        checkoutItems.appendChild(checkoutItem);
    });
    
    checkoutTotal.textContent = total.toFixed(2);
}

// Place order function
function placeOrder() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add some products before placing an order.');
        return;
    }
    
    // Validate shipping form
    if (!validateShippingForm()) {
        alert('Please fill in all required shipping information.');
        return;
    }
    
    // Get payment method
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    
    // Create order
    const orderId = Date.now(); // Simple unique ID
    const order = {
        id: orderId,
        customer: currentUser.username,
        items: [...cart],
        total: cart.reduce((total, item) => total + (item.price * item.quantity), 0),
        status: 'pending',
        date: new Date().toLocaleDateString(),
        paymentMethod: paymentMethod,
        shippingInfo: getShippingInfo()
    };
    
    orders.push(order);
    cart = [];
    updateCartCount();
    
    // Show order confirmation
    showOrderConfirmation(order);
}

// Validate shipping form
function validateShippingForm() {
    const requiredFields = ['full-name', 'email', 'address', 'city', 'zip'];
    
    for (const fieldId of requiredFields) {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            return false;
        }
    }
    
    return true;
}

// Get shipping information from form
function getShippingInfo() {
    return {
        fullName: document.getElementById('full-name').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        zip: document.getElementById('zip').value
    };
}

// Show order confirmation
function showOrderConfirmation(order) {
    orderConfirmationContent.innerHTML = `
        <div class="text-center">
            <h3 style="color: #28a745;">Thank you for your order!</h3>
            <p>Your order has been placed successfully.</p>
        </div>
        <div class="order-details mt-20">
            <p><strong>Order ID:</strong> #${order.id}</p>
            <p><strong>Order Date:</strong> ${order.date}</p>
            <p><strong>Payment Method:</strong> ${order.paymentMethod === 'paypal' ? 'PayPal' : 'Cash on Delivery'}</p>
            <p><strong>Total Amount:</strong> $${order.total.toFixed(2)}</p>
            <p><strong>Shipping Address:</strong> ${order.shippingInfo.address}, ${order.shippingInfo.city}, ${order.shippingInfo.zip}</p>
        </div>
        ${order.paymentMethod === 'paypal' ? 
            '<div class="paypal-notice mt-20"><p>You will be redirected to PayPal to complete your payment.</p></div>' : 
            '<div class="cash-notice mt-20"><p>Please have the exact amount ready when your order is delivered.</p></div>'
        }
    `;
    
    orderConfirmationModal.style.display = 'block';
}

// Render customer orders
function renderOrders() {
    ordersContainer.innerHTML = '';
    
    const userOrders = orders.filter(order => order.customer === currentUser.username);
    
    if (userOrders.length === 0) {
        ordersContainer.innerHTML = '<p class="text-center">You have no orders yet.</p>';
        return;
    }
    
    userOrders.forEach(order => {
        const orderElement = document.createElement('div');
        orderElement.className = 'cart-item';
        
        orderElement.innerHTML = `
            <div>
                <div><strong>Order #${order.id}</strong></div>
                <div>Date: ${order.date}</div>
                <div>Status: <span class="order-status">${order.status}</span></div>
                <div>Payment: ${order.paymentMethod === 'paypal' ? 'PayPal' : 'Cash on Delivery'}</div>
            </div>
            <div>
                <div>Total: $${order.total.toFixed(2)}</div>
            </div>
        `;
        
        ordersContainer.appendChild(orderElement);
    });
}

// Render staff orders
function renderStaffOrders() {
    staffOrdersContainer.innerHTML = '';
    
    if (orders.length === 0) {
        staffOrdersContainer.innerHTML = '<p class="text-center">No orders to display.</p>';
        return;
    }
    
    orders.forEach(order => {
        const orderElement = document.createElement('div');
        orderElement.className = 'cart-item';
        
        orderElement.innerHTML = `
            <div>
                <div><strong>Order #${order.id}</strong></div>
                <div>Customer: ${order.customer}</div>
                <div>Date: ${order.date}</div>
                <div>Payment: ${order.paymentMethod === 'paypal' ? 'PayPal' : 'Cash on Delivery'}</div>
                <div>Status: 
                    <select class="status-select" data-id="${order.id}">
                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                        <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                        <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                    </select>
                </div>
            </div>
            <div>
                <div>Total: $${order.total.toFixed(2)}</div>
            </div>
        `;
        
        staffOrdersContainer.appendChild(orderElement);
    });
    
    // Add event listeners to status selects
    document.querySelectorAll('.status-select').forEach(select => {
        select.addEventListener('change', (e) => {
            const orderId = parseInt(e.target.getAttribute('data-id'));
            const newStatus = e.target.value;
            updateOrderStatus(orderId, newStatus);
        });
    });
}

// Update order status (for staff)
function updateOrderStatus(orderId, newStatus) {
    const order = orders.find(o => o.id === orderId);
    
    if (order) {
        order.status = newStatus;
        alert(`Order #${orderId} status updated to: ${newStatus}`);
    }
}

// Switch admin tabs
function switchAdminTab(tabId) {
    // Update active tab
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`.admin-tab[data-tab="${tabId}"]`).classList.add('active');
    
    // Update active content
    document.querySelectorAll('.admin-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabId}-tab`).classList.add('active');
}

// Render products in admin panel
function renderAdminProducts() {
    adminProductsTable.innerHTML = '';
    
    products.forEach(product => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${product.id}</td>
            <td>
                <div class="admin-product-image">
                    <img src="${product.image}" 
                         alt="${product.name}" 
                         onerror="handleImageError(this)">
                </div>
            </td>
            <td>${product.name}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>${product.description}</td>
            <td>
                <button class="btn edit-product-btn" data-id="${product.id}">Edit</button>
                <button class="btn delete-product-btn" data-id="${product.id}">Delete</button>
            </td>
        `;
        
        adminProductsTable.appendChild(row);
    });
    
    // Add event listeners to product buttons
    document.querySelectorAll('.edit-product-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            editProduct(productId);
        });
    });
    
    document.querySelectorAll('.delete-product-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            deleteProduct(productId);
        });
    });
}

// Render users in admin panel
function renderAdminUsers() {
    adminUsersTable.innerHTML = '';
    
    users.forEach(user => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.username}</td>
            <td>${user.role}</td>
            <td>
                <button class="btn edit-user-btn" data-id="${user.id}">Edit</button>
                <button class="btn delete-user-btn" data-id="${user.id}">Delete</button>
            </td>
        `;
        
        adminUsersTable.appendChild(row);
    });
    
    // Add event listeners to user buttons
    document.querySelectorAll('.edit-user-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const userId = parseInt(e.target.getAttribute('data-id'));
            editUser(userId);
        });
    });
    
    document.querySelectorAll('.delete-user-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const userId = parseInt(e.target.getAttribute('data-id'));
            deleteUser(userId);
        });
    });
}

// Edit product (placeholder function)
function editProduct(productId) {
    alert(`Edit product with ID: ${productId} (functionality not implemented in this demo)`);
}

// Delete product (placeholder function)
function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        alert(`Delete product with ID: ${productId} (functionality not implemented in this demo)`);
    }
}

// Edit user (placeholder function)
function editUser(userId) {
    alert(`Edit user with ID: ${userId} (functionality not implemented in this demo)`);
}

// Delete user (placeholder function)
function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        alert(`Delete user with ID: ${userId} (functionality not implemented in this demo)`);
    }
}

// Show add product modal
function showAddProductModal() {
    alert('Add product functionality not implemented in this demo');
}

// Show add user modal
function showAddUserModal() {
    alert('Add user functionality not implemented in this demo');
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);