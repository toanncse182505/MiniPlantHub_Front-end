import React, {useState} from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Homepage from '../pages/Homepage/Homepage.component.jsx';
import ProductsPage from "../pages/Products/Products.component.jsx";
import {Footer, Header} from "../layouts/Layout.jsx";
import AddToCartComponent from "../pages/AddToCart/AddToCart.component.jsx";
import OrderComponent from "../pages/Order/Order.component.jsx";
import ProductDetailsComponent from "../pages/ProductDetails/ProductDetails.component.jsx";
import AIConsultantPage from '../pages/AIService/AIConsultant.component.jsx';
import FengShuiConsultant from '../pages/FengShuiConsultant/FengShui.component.jsx';
import PlantCareReminder from '../pages/ReminderSystem/PlantCareReminder.component.jsx';
import Login from '../pages/Login/Login.component.jsx';
import UserProfile from '../pages/UserProfile/UserProfile.component.jsx';
import OrderProcess from '../pages/OrderProcess/OrderProcess.component.jsx';
import OrderSuccess from '../pages/OrderSuccess/OrderSuccess.component.jsx';
import { AuthProvider } from '../contexts/AuthContext';

function App() {
    const [cart, setCart] = useState([]);
    const [orders, setOrders] = useState([]);

    // Tính tổng tiền giỏ hàng
    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    const addToCart = (product, quantity = 1) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                // Nếu sản phẩm đã có trong giỏ, tăng số lượng
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
                        : item
                );
            } else {
                // Nếu sản phẩm chưa có, thêm mới
                return [...prevCart, { ...product, quantity: Math.min(quantity, product.stock) }];
            }
        });
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const updateCartQuantity = (productId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(productId);
            return;
        }

        // Tìm sản phẩm trong danh sách để kiểm tra stock
        const product = cart.find(item => item.id === productId);
        if (product && newQuantity <= product.stock) {
            setCart(prevCart =>
                prevCart.map(item =>
                    item.id === productId ? { ...item, quantity: newQuantity } : item
                )
            );
        }
    };

    const clearCart = () => {
        setCart([]);
    };

    // Hàm tạo order mới sau khi thanh toán thành công
    const createOrder = (orderData) => {
        const newOrder = {
            id: `MH${Date.now().toString().slice(-6)}`,
            date: new Date().toISOString().split('T')[0],
            status: 'processing',
            total: orderData.total,
            items: orderData.items,
            address: orderData.address,
            phone: orderData.phone,
            payment: orderData.paymentMethod,
            shipping: orderData.deliveryFee,
            tracking: [
                { 
                    time: new Date().toLocaleString('vi-VN'), 
                    status: 'Đặt hàng thành công', 
                    desc: 'Đơn hàng đã được xác nhận' 
                }
            ]
        };

        setOrders(prevOrders => [newOrder, ...prevOrders]);
        
        // Xóa các sản phẩm đã đặt khỏi giỏ hàng
        const orderedProductIds = orderData.items.map(item => item.id);
        setCart(prevCart => prevCart.filter(item => !orderedProductIds.includes(item.id)));
        
        return newOrder;
    };

    // Hàm cập nhật trạng thái đơn hàng
    const updateOrderStatus = (orderId, newStatus, additionalTracking = null) => {
        setOrders(prevOrders => 
            prevOrders.map(order => 
                order.id === orderId 
                    ? { 
                        ...order, 
                        status: newStatus,
                        tracking: [
                            ...order.tracking,
                            ...(additionalTracking ? [additionalTracking] : [])
                        ]
                    }
                    : order
            )
        );
    };

    return (
        <AuthProvider>
            <div>
                {/* Navigation (tuỳ chọn) */}
                {/*<nav>*/}
                {/*    <Link to="/">Home</Link> | <Link to="/about">About</Link>*/}
                {/*</nav>*/}

                {/* Routes */}
                <Header
                    cart={cart}
                    cartTotal={cartTotal}
                    removeFromCart={removeFromCart}
                    updateCartQuantity={updateCartQuantity}
                    orders={orders}
                />

                <Routes>
                    <Route path="/" element={<Homepage addToCart={addToCart} />} />
                    <Route path="/products" element={
                        <ProductsPage
                            cart={cart}
                            addToCart={addToCart}
                            removeFromCart={removeFromCart}
                            updateCartQuantity={updateCartQuantity}
                        />
                    } />
                    <Route path="/product-details" element={<ProductDetailsComponent />} />
                    <Route path="/add-to-cart" element={
                        <AddToCartComponent
                            cart={cart}
                            cartTotal={cartTotal}
                            removeFromCart={removeFromCart}
                            updateCartQuantity={updateCartQuantity}
                            createOrder={createOrder}
                        />
                    } />
                    <Route path="/order" element={
                        <OrderComponent
                            orders={orders}
                            setOrders={setOrders}
                            updateOrderStatus={updateOrderStatus}
                        />
                    } />
                    <Route path="/login" element={<Login />} />
                    <Route path="/profile" element={<UserProfile />} />
                    <Route path="/order-process" element={<OrderProcess />} />
                    <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/ai-consultant" element={< AIConsultantPage />} />
                <Route path="/feng-shui" element={< FengShuiConsultant />} />
                <Route path="/plant-care-reminder" element={<PlantCareReminder />} />
                <Route 
                path="/checkout" 
                element={
                    <OrderProcess 
                        cart={cart}
                        updateCartQuantity={updateCartQuantity}
                        removeFromCart={removeFromCart}
                        clearCart={clearCart}
                    />
                } 
            />
                </Routes>

                <Footer />
            </div>
        </AuthProvider>
    );
}

export default App;
