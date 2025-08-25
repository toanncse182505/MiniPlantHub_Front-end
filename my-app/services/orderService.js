// Get auth data from storage
export const getAuthData = () => {
    const data = localStorage.getItem('authUser') || sessionStorage.getItem('authUser');
    return data ? JSON.parse(data) : null;
};

// Create order from cart items
export const createOrderFromCart = async (orderData) => {
    const authData = getAuthData();
    if (!authData || !authData.token) {
        throw new Error('Người dùng chưa đăng nhập');
    }

    try {
        const response = await fetch('http://localhost:5055/api/Orders/buy-now', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authData.token}`,
                'X-Session-Id': authData.sessionId || ''
            },
            body: JSON.stringify({
                items: orderData.items.map(item => ({
                    productId: item.id,
                    quantity: item.quantity
                })),
                shippingAddress: orderData.shippingAddress,
                customerNotes: orderData.customerNotes || ''
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Không thể tạo đơn hàng');
        }

        return await response.json();
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

// Calculate order totals
// export const calculateOrderTotals = (cartItems) => {
//     const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//     const shippingFee = subtotal > 500000 ? 0 : 30000; // Free shipping over 500k
//     const discount = 0; // Can implement discount logic
//     const total = subtotal + shippingFee - discount;

//     return {
//         subtotal,
//         shippingFee,
//         discount,
//         total
//     };
// };

// Validate shipping information
export const validateShippingInfo = (shippingInfo) => {
    const errors = {};
    
    if (!shippingInfo.fullName?.trim()) {
        errors.fullName = 'Vui lòng nhập họ tên';
    }
    
    if (!shippingInfo.phone?.trim()) {
        errors.phone = 'Vui lòng nhập số điện thoại';
    } else if (!/^[0-9]{10,11}$/.test(shippingInfo.phone)) {
        errors.phone = 'Số điện thoại không hợp lệ';
    }
    
    if (!shippingInfo.address?.trim()) {
        errors.address = 'Vui lòng nhập địa chỉ giao hàng';
    }
    
    if (!shippingInfo.city?.trim()) {
        errors.city = 'Vui lòng chọn tỉnh/thành phố';
    }
    
    if (!shippingInfo.district?.trim()) {
        errors.district = 'Vui lòng chọn quận/huyện';
    }

    return errors;
};

// Fetch all orders for current user
export const fetchOrders = async () => {
    const authData = getAuthData();
    if (!authData || !authData.token) {
        throw new Error('Người dùng chưa đăng nhập');
    }

    try {
        const response = await fetch('http://localhost:5055/api/Orders', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${authData.token}`,
                'X-Session-Id': authData.sessionId || '',
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Không thể lấy danh sách đơn hàng');
        }

        const orders = await response.json();
        return Array.isArray(orders) ? orders : [orders];
    } catch (error) {
        console.error('Error fetching orders:', error);
        throw error;
    }
};

// Fetch order detail by ID
export const fetchOrderDetail = async (orderId) => {
    const authData = getAuthData();
    if (!authData || !authData.token) {
        throw new Error('Người dùng chưa đăng nhập');
    }

    try {
        const response = await fetch(`http://localhost:5055/api/Orders/${orderId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${authData.token}`,
                'X-Session-Id': authData.sessionId || '',
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Không thể lấy chi tiết đơn hàng');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching order detail:', error);
        throw error;
    }
};

// Cancel order
export const cancelOrder = async (orderId) => {
    const authData = getAuthData();
    if (!authData || !authData.token) {
        throw new Error('Người dùng chưa đăng nhập');
    }

    try {
        const response = await fetch(`http://localhost:5055/api/Orders/${orderId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${authData.token}`,
                'X-Session-Id': authData.sessionId || '',
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Không thể hủy đơn hàng');
        }

        return await response.json();
    } catch (error) {
        console.error('Error canceling order:', error);
        throw error;
    }
};

// Transform backend order data to frontend format
export const transformOrderData = (backendOrder) => {
    return {
        id: backendOrder.id,
        orderNumber: backendOrder.orderNumber,
        date: backendOrder.orderDate,
        status: mapOrderStatus(backendOrder.orderStatus),
        total: backendOrder.totalAmount,
        shipping: backendOrder.shippingFee || 0,
        address: backendOrder.shippingAddress,
        phone: backendOrder.customerPhone || '',
        payment: 'cod', // Default, có thể cập nhật từ backend
        items: backendOrder.orderItems?.map(item => ({
            id: item.id,
            name: item.productName,
            price: item.unitPrice,
            quantity: item.quantity,
            img: item.productImage || '/placeholder-image.jpg'
        })) || [],
        tracking: generateTrackingData(backendOrder)
    };
};

// Map backend status to frontend status
const mapOrderStatus = (backendStatus) => {
    const statusMap = {
        'Pending': 'processing',
        'Confirmed': 'processing',
        'Processing': 'processing',
        'Shipped': 'shipping',
        'Delivered': 'delivered',
        'Cancelled': 'cancelled'
    };
    return statusMap[backendStatus] || 'processing';
};

// Generate tracking data from backend order
const generateTrackingData = (order) => {
    const tracking = [];
    
    // Order created
    tracking.push({
        time: new Date(order.orderDate).toLocaleString('vi-VN'),
        status: 'Đơn hàng đã được tạo',
        desc: 'Đơn hàng đã được đặt thành công'
    });

    // Status-based tracking
    if (order.confirmedDate) {
        tracking.push({
            time: new Date(order.confirmedDate).toLocaleString('vi-VN'),
            status: 'Đơn hàng đã được xác nhận',
            desc: 'Đơn hàng đã được xác nhận và đang chuẩn bị'
        });
    }

    if (order.shippedDate) {
        tracking.push({
            time: new Date(order.shippedDate).toLocaleString('vi-VN'),
            status: 'Đang giao hàng',
            desc: 'Đơn hàng đã được giao cho đơn vị vận chuyển'
        });
    }

    if (order.deliveredDate) {
        tracking.push({
            time: new Date(order.deliveredDate).toLocaleString('vi-VN'),
            status: 'Đã giao hàng',
            desc: 'Đơn hàng đã được giao thành công'
        });
    }

    if (order.cancelledDate) {
        tracking.push({
            time: new Date(order.cancelledDate).toLocaleString('vi-VN'),
            status: 'Đã hủy đơn hàng',
            desc: 'Đơn hàng đã được hủy theo yêu cầu'
        });
    }

    return tracking;
};

export const createOrderFromItems = async (orderData) => {
    const authData = getAuthData();
    if (!authData || !authData.token) {
        throw new Error('Người dùng chưa đăng nhập');
    }

    try {
        const response = await fetch('http://localhost:5055/api/Orders/buy-now', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authData.token}`,
                'X-Session-Id': authData.sessionId || ''
            },
            body: JSON.stringify({
                Items: orderData.items.map(item => ({
                    ProductId: item.id,
                    Quantity: item.quantity
                })),
                ShippingAddress: orderData.shippingAddress,
                CustomerNotes: orderData.customerNotes || ''
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Không thể tạo đơn hàng');
        }

        const result = await response.json();
        return result;
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

// Calculate order totals
export const calculateOrderTotals = (items) => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingFee = subtotal >= 500000 ? 0 : 30000; // Free shipping over 500k
    const total = subtotal + shippingFee;

    return { subtotal, shippingFee, total };
};

