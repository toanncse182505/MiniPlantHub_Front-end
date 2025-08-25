// Get auth data
export const getAuthData = () => {
    const data = localStorage.getItem('authUser') || sessionStorage.getItem('authUser');
    return data ? JSON.parse(data) : null;
};

// Get session ID
export const getSessionId = () => {
    return localStorage.getItem('guestSessionId') || 
           sessionStorage.getItem('guestSessionId') ||
           getCookie('X-Session-Id');
};

const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
};

const getHeaders = () => {
    const authData = getAuthData();
    const sessionId = getSessionId();
    
    const headers = {
        'Content-Type': 'application/json'
    };
    
    if (sessionId && !authData?.token) {
        headers['X-Session-Id'] = sessionId;
    }
    
    if (authData?.token) {
        headers['Authorization'] = `Bearer ${authData.token}`;
    }
    
    return headers;
};

// Get cart
export const getCart = async () => {
    try {
        const response = await fetch('http://localhost:5055/api/Cart', {
            method: 'GET',
            headers: getHeaders()
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Không thể lấy giỏ hàng');
        }

        return await response.json();
    } catch (error) {
        console.error('Error getting cart:', error);
        throw error;
    }
};

// Update cart item
export const updateCartItem = async (productId, quantity) => {
    try {
        const response = await fetch('http://localhost:5055/api/Cart/update', {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify({
                ProductId: productId,
                Quantity: quantity
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Không thể cập nhật giỏ hàng');
        }

        return await response.json();
    } catch (error) {
        console.error('Error updating cart:', error);
        throw error;
    }
};

// Remove from cart
export const removeFromCart = async (productId) => {
    try {
        const response = await fetch(`http://localhost:5055/api/Cart/remove/${productId}`, {
            method: 'DELETE',
            headers: getHeaders()
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Không thể xóa sản phẩm');
        }

        return await response.json();
    } catch (error) {
        console.error('Error removing from cart:', error);
        throw error;
    }
};

// Add to cart
export const addToCart = async (productId, quantity = 1) => {
    try {
        const response = await fetch('http://localhost:5055/api/Cart/add', {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({
                ProductId: productId,
                Quantity: quantity
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Không thể thêm vào giỏ hàng');
        }

        const result = await response.json();
        
        // Store session ID if returned
        if (result.sessionId && result.sessionId.startsWith('guest_')) {
            localStorage.setItem('guestSessionId', result.sessionId);
        }
        
        return result;
    } catch (error) {
        console.error('Error adding to cart:', error);
        throw error;
    }
};
