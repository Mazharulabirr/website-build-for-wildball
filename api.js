/**
 * Wildball API Client
 * Handles all communication between frontend and backend server
 */
const WildballAPI = (function() {
    const BASE_URL = '/api';

    // Get stored auth token
    function getToken() {
        return localStorage.getItem('wildball-token');
    }

    // Set auth token
    function setToken(token) {
        localStorage.setItem('wildball-token', token);
    }

    // Clear auth token
    function clearToken() {
        localStorage.removeItem('wildball-token');
    }

    // Get stored user
    function getStoredUser() {
        try {
            return JSON.parse(localStorage.getItem('wildball-current-user') || 'null');
        } catch { return null; }
    }

    // Set stored user
    function setStoredUser(user) {
        localStorage.setItem('wildball-current-user', JSON.stringify(user));
    }

    // Clear stored user
    function clearStoredUser() {
        localStorage.removeItem('wildball-current-user');
    }

    // Base fetch wrapper with auth header
    async function apiFetch(endpoint, options = {}) {
        const token = getToken();
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` }),
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(`${BASE_URL}${endpoint}`, config);
            const data = await response.json();

            // If token expired, clear auth
            if (response.status === 401) {
                clearToken();
                clearStoredUser();
            }

            return { ok: response.ok, status: response.status, data };
        } catch (error) {
            console.error('API Error:', error);
            return { ok: false, status: 0, data: { success: false, message: 'Network error. Please check your connection.' } };
        }
    }

    // ==================== AUTH API ====================

    async function register(name, email, password, role) {
        const result = await apiFetch('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ name, email, password, role })
        });

        if (result.ok && result.data.token) {
            setToken(result.data.token);
            setStoredUser(result.data.user);
        }

        return result.data;
    }

    async function login(email, password) {
        const result = await apiFetch('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });

        if (result.ok && result.data.token) {
            setToken(result.data.token);
            setStoredUser(result.data.user);
        }

        return result.data;
    }

    function logout() {
        clearToken();
        clearStoredUser();
    }

    async function getProfile() {
        const result = await apiFetch('/auth/me');
        if (result.ok) {
            setStoredUser(result.data.user);
        }
        return result.data;
    }

    async function updateProfile(data) {
        const result = await apiFetch('/auth/profile', {
            method: 'PUT',
            body: JSON.stringify(data)
        });

        if (result.ok) {
            setStoredUser(result.data.user);
        }

        return result.data;
    }

    async function changePassword(currentPassword, newPassword) {
        const result = await apiFetch('/auth/password', {
            method: 'PUT',
            body: JSON.stringify({ currentPassword, newPassword })
        });
        return result.data;
    }

    function isLoggedIn() {
        return !!getToken() && !!getStoredUser();
    }

    function getCurrentUser() {
        return getStoredUser();
    }

    // ==================== PRODUCTS API ====================

    async function getProducts() {
        const result = await apiFetch('/products');
        return result.data;
    }

    async function getAllProducts() {
        const result = await apiFetch('/products/all');
        return result.data;
    }

    async function createProduct(productData) {
        const result = await apiFetch('/products', {
            method: 'POST',
            body: JSON.stringify(productData)
        });
        return result.data;
    }

    async function updateProduct(id, productData) {
        const result = await apiFetch(`/products/${id}`, {
            method: 'PUT',
            body: JSON.stringify(productData)
        });
        return result.data;
    }

    async function updateStock(id, stock) {
        const result = await apiFetch(`/products/${id}/stock`, {
            method: 'PUT',
            body: JSON.stringify({ stock })
        });
        return result.data;
    }

    async function deleteProduct(id) {
        const result = await apiFetch(`/products/${id}`, {
            method: 'DELETE'
        });
        return result.data;
    }

    // ==================== ORDERS API ====================

    async function placeOrder(orderData) {
        const result = await apiFetch('/orders', {
            method: 'POST',
            body: JSON.stringify(orderData)
        });
        return result.data;
    }

    async function placeGuestOrder(orderData) {
        const result = await apiFetch('/orders/guest', {
            method: 'POST',
            body: JSON.stringify(orderData)
        });
        return result.data;
    }

    async function getMyOrders() {
        const result = await apiFetch('/orders/my');
        return result.data;
    }

    async function getAllOrders(filters = {}) {
        const params = new URLSearchParams(filters).toString();
        const result = await apiFetch(`/orders?${params}`);
        return result.data;
    }

    async function updateOrderStatus(orderId, status) {
        const result = await apiFetch(`/orders/${orderId}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status })
        });
        return result.data;
    }

    async function getOrderInvoice(orderId) {
        const result = await apiFetch(`/orders/${orderId}/invoice`);
        return result.data;
    }

    // ==================== ADMIN API ====================

    async function getAdminStats() {
        const result = await apiFetch('/admin/stats');
        return result.data;
    }

    async function getAdminUsers() {
        const result = await apiFetch('/admin/users');
        return result.data;
    }

    async function deleteUser(id) {
        const result = await apiFetch(`/admin/users/${id}`, {
            method: 'DELETE'
        });
        return result.data;
    }

    async function getAdminInvoices(search = '') {
        const params = search ? `?search=${encodeURIComponent(search)}` : '';
        const result = await apiFetch(`/admin/invoices${params}`);
        return result.data;
    }

    // ==================== CART (still localStorage, but uses server product IDs) ====================

    function getCart() {
        try {
            return JSON.parse(localStorage.getItem('wildball-cart') || '[]');
        } catch { return []; }
    }

    function saveCart(cart) {
        localStorage.setItem('wildball-cart', JSON.stringify(cart));
    }

    function clearCart() {
        localStorage.removeItem('wildball-cart');
    }

    function addToCart(product) {
        const cart = getCart();
        const existing = cart.find(item => item.productId === product._id || item.productId === product.id);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({
                productId: product._id || product.id,
                name: product.name,
                price: product.price,
                emoji: product.emoji,
                qty: 1
            });
        }
        saveCart(cart);
        return cart;
    }

    // Public API
    return {
        // Auth
        register,
        login,
        logout,
        getProfile,
        updateProfile,
        changePassword,
        isLoggedIn,
        getCurrentUser,
        getStoredUser,

        // Products
        getProducts,
        getAllProducts,
        createProduct,
        updateProduct,
        updateStock,
        deleteProduct,

        // Orders
        placeOrder,
        placeGuestOrder,
        getMyOrders,
        getAllOrders,
        updateOrderStatus,
        getOrderInvoice,

        // Admin
        getAdminStats,
        getAdminUsers,
        deleteUser,
        getAdminInvoices,

        // Cart (client-side)
        getCart,
        saveCart,
        clearCart,
        addToCart
    };
})();
