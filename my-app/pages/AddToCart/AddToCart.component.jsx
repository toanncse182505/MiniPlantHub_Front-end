import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Container, Grid, Card, CardContent, Typography, Button, Box,
    Checkbox, IconButton, Divider, TextField, Paper, Avatar,
    Chip, Rating, FormControl, InputLabel, Select, MenuItem,
    RadioGroup, FormControlLabel, Radio, Stepper, Step, StepLabel,
    Dialog, DialogTitle, DialogContent, DialogActions, Alert,
    List, ListItem, ListItemText, ListItemIcon, Fab,
    CircularProgress, Snackbar, Badge, Collapse
} from '@mui/material';
import {
    Add, Remove, Delete, ShoppingCart, LocalShipping, Payment,
    CheckCircle, CreditCard, AccountBalance, Phone, QrCode,
    Security, Verified, Chat, ArrowBack, LocationOn, 
    Schedule, Info, ExpandMore, ExpandLess, Home, Receipt
} from '@mui/icons-material';

// Import cart service
import { 
    getCart, 
    addToCart as addToCartAPI, 
    updateCartItem, 
    removeFromCart as removeFromCartAPI
    // clearCart
} from '../../services/cartService';

// Import order service
import { createOrderFromItems } from '../../services/orderService';

const AddToCart = () => {
    const navigate = useNavigate();

    // Cart State
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [cartSummary, setCartSummary] = useState({
        totalItems: 0,
        subtotal: 0,
        shippingFee: 0,
        total: 0
    });

    // UI State
    const [selectedItems, setSelectedItems] = useState(new Set());
    const [activeStep, setActiveStep] = useState(0);
    const [showOrderSuccess, setShowOrderSuccess] = useState(false);
    const [expandSummary, setExpandSummary] = useState(true);
    
    // Form State
    const [shippingInfo, setShippingInfo] = useState({
        fullName: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        district: '',
        ward: '',
        note: ''
    });
    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [deliveryOption, setDeliveryOption] = useState('standard');
    const [promoCode, setPromoCode] = useState('');
    const [isPromoApplied, setIsPromoApplied] = useState(false);
    
    // Notification
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'info'
    });

    // Constants
    const steps = ['Giỏ hàng', 'Thông tin giao hàng', 'Thanh toán', 'Hoàn tất'];
    
    const addresses = [
        {
            id: 0,
            name: 'Nguyễn Văn A',
            phone: '0123456789',
            address: '123 Đường ABC, Phường XYZ, Quận 1, TP.HCM',
            isDefault: true
        }
    ];

    const paymentMethods = [
        { id: 'cod', name: 'Thanh toán khi nhận hàng (COD)', icon: <Payment />, fee: 0 },
        { id: 'banking', name: 'Chuyển khoản ngân hàng', icon: <AccountBalance />, fee: 0 },
        { id: 'credit', name: 'Thẻ tín dụng/Ghi nợ', icon: <CreditCard />, fee: 0 },
        { id: 'momo', name: 'Ví MoMo', icon: <Phone />, fee: 0 },
        { id: 'zalopay', name: 'ZaloPay', icon: <QrCode />, fee: 0 }
    ];

    const deliveryOptions = [
        { id: 'standard', name: 'Giao hàng tiêu chuẩn', time: '3-5 ngày', fee: 30000 },
        { id: 'express', name: 'Giao hàng nhanh', time: '1-2 ngày', fee: 50000 },
        { id: 'same-day', name: 'Giao trong ngày', time: 'Trong ngày', fee: 80000 }
    ];

    const vietnamCities = [
        'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng',
        'Cần Thơ', 'Biên Hòa', 'Huế', 'Nha Trang', 'Buôn Ma Thuột',
        'Vũng Tàu', 'Phan Thiết', 'Long Xuyên', 'Pleiku', 'Mỹ Tho'
    ];

    // Load cart on component mount
    useEffect(() => {
        loadCart();
    }, []);

    // Update selected items when cart changes
    useEffect(() => {
        if (cart.length > 0) {
            setSelectedItems(new Set(cart.map(item => item.productId)));
        }
    }, [cart]);

    // Calculate totals
    const filteredCartItems = cart.filter(item => selectedItems.has(item.productId));
    
    const totals = useMemo(() => {
        const subtotal = filteredCartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const deliveryFee = filteredCartItems.length > 0 
            ? deliveryOptions.find(opt => opt.id === deliveryOption)?.fee || 0 
            : 0;
        const promoDiscount = isPromoApplied ? subtotal * 0.1 : 0;
        const total = subtotal + deliveryFee - promoDiscount;

        return {
            subtotal,
            deliveryFee,
            promoDiscount,
            total,
            itemCount: filteredCartItems.length,
            totalQuantity: filteredCartItems.reduce((sum, item) => sum + item.quantity, 0)
        };
    }, [filteredCartItems, deliveryOption, isPromoApplied]);

    // API Functions
    const loadCart = async () => {
        try {
            setLoading(true);
            setError('');
            
            const response = await getCart();
            
            if (response.success !== false) {
                setCart(response.items || []);
                setCartSummary(response.summary || {});
            } else {
                setCart([]);
            }
        } catch (err) {
            console.error('Load cart error:', err);
            setError(err.message || 'Không thể tải giỏ hàng');
            setCart([]);
        } finally {
            setLoading(false);
        }
    };

    const handleQuantityChange = async (productId, newQuantity) => {
        if (newQuantity < 1) return;

        const item = cart.find(item => item.productId === productId);
        if (newQuantity > item.stockQuantity) {
            showSnackbar(`Chỉ còn ${item.stockQuantity} sản phẩm trong kho`, 'warning');
            return;
        }

        try {
            await updateCartItem(productId, newQuantity);
            await loadCart();
            showSnackbar('Đã cập nhật số lượng', 'success');
        } catch (err) {
            showSnackbar(err.message || 'Không thể cập nhật số lượng', 'error');
        }
    };

    const handleRemoveItem = async (productId) => {
        try {
            await removeFromCartAPI(productId);
            await loadCart();
            
            // Remove from selected items
            setSelectedItems(prev => {
                const newSet = new Set(prev);
                newSet.delete(productId);
                return newSet;
            });
            
            showSnackbar('Đã xóa sản phẩm khỏi giỏ hàng', 'success');
        } catch (err) {
            showSnackbar(err.message || 'Không thể xóa sản phẩm', 'error');
        }
    };

    const handleSelectItem = (productId, selected) => {
        setSelectedItems(prev => {
            const newSet = new Set(prev);
            if (selected) {
                newSet.add(productId);
            } else {
                newSet.delete(productId);
            }
            return newSet;
        });
    };

    const handleSelectAll = (selected) => {
        if (selected) {
            setSelectedItems(new Set(cart.map(item => item.productId)));
        } else {
            setSelectedItems(new Set());
        }
    };

    const handleApplyPromo = () => {
        if (promoCode === 'PLANT10') {
            setIsPromoApplied(true);
            showSnackbar('Áp dụng mã giảm giá thành công', 'success');
        } else {
            showSnackbar('Mã giảm giá không hợp lệ', 'error');
        }
    };

    const handlePlaceOrder = async () => {
        try {
            setLoading(true);

            // Validate shipping info
            if (!shippingInfo.fullName.trim()) {
                showSnackbar('Vui lòng nhập họ tên', 'error');
                return;
            }
            if (!shippingInfo.phone.trim()) {
                showSnackbar('Vui lòng nhập số điện thoại', 'error');
                return;
            }
            if (!shippingInfo.address.trim()) {
                showSnackbar('Vui lòng nhập địa chỉ giao hàng', 'error');
                return;
            }
            if (!shippingInfo.city.trim()) {
                showSnackbar('Vui lòng chọn tỉnh/thành phố', 'error');
                return;
            }

            // Prepare order data
            const orderData = {
                items: filteredCartItems,
                shippingAddress: [
                    shippingInfo.address,
                    shippingInfo.ward,
                    shippingInfo.district,
                    shippingInfo.city
                ].filter(Boolean).join(', '),
                customerNotes: [
                    `Người nhận: ${shippingInfo.fullName}`,
                    `SĐT: ${shippingInfo.phone}`,
                    shippingInfo.email ? `Email: ${shippingInfo.email}` : '',
                    `Phương thức thanh toán: ${paymentMethods.find(p => p.id === paymentMethod)?.name}`,
                    `Phương thức giao hàng: ${deliveryOptions.find(d => d.id === deliveryOption)?.name}`,
                    shippingInfo.note ? `Ghi chú: ${shippingInfo.note}` : ''
                ].filter(Boolean).join(' | ')
            };

            const result = await createOrderFromItems(orderData);
            
            showSnackbar('Đặt hàng thành công!', 'success');
            setShowOrderSuccess(true);
            setActiveStep(3);

            // Clear selected items from cart
            for (const item of filteredCartItems) {
                await removeFromCartAPI(item.productId);
            }
            
            await loadCart();

        } catch (err) {
            console.error('Order creation failed:', err);
            showSnackbar(err.message || 'Đặt hàng thất bại', 'error');
        } finally {
            setLoading(false);
        }
    };

    const showSnackbar = (message, severity = 'info') => {
        setSnackbar({ open: true, message, severity });
    };

    const allSelected = cart.length > 0 && cart.every(item => selectedItems.has(item.productId));

    if (loading && cart.length === 0) {
        return (
            <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
                <CircularProgress size={60} sx={{ color: '#4CAF50', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                    Đang tải giỏ hàng...
                </Typography>
            </Container>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 2 }}>
            {/* Header */}
            <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate('/products')}
                    sx={{ color: '#4CAF50' }}
                >
                    Quay lại mua sắm
                </Button>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2E7D32', flex: 1 }}>
                    Giỏ hàng của bạn
                </Typography>
                <Badge badgeContent={totals.totalQuantity} color="success">
                    <ShoppingCart sx={{ fontSize: 32, color: '#4CAF50' }} />
                </Badge>
            </Box>

            {/* Error State */}
            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                    {error}
                </Alert>
            )}

            {/* Stepper */}
            <Paper sx={{ p: 3, mb: 3 }}>
                <Stepper activeStep={activeStep} alternativeLabel>
                    {steps.map((label, index) => (
                        <Step key={index}>
                            <StepLabel>{label}</StepLabel>
                        </Step>
                    ))}
                </Stepper>
            </Paper>

            {cart.length === 0 ? (
                /* Empty Cart */
                <Paper sx={{ p: 6, textAlign: 'center' }}>
                    <ShoppingCart sx={{ fontSize: 80, color: '#ccc', mb: 2 }} />
                    <Typography variant="h5" gutterBottom color="text.secondary">
                        Giỏ hàng trống
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        Hãy thêm sản phẩm vào giỏ hàng để bắt đầu mua sắm
                    </Typography>
                    <Button
                        variant="contained"
                        size="large"
                        startIcon={<ShoppingCart />}
                        onClick={() => navigate('/products')}
                        sx={{
                            bgcolor: '#4CAF50',
                            '&:hover': { bgcolor: '#45a049' },
                            px: 4,
                            py: 1.5
                        }}
                    >
                        Mua sắm ngay
                    </Button>
                </Paper>
            ) : (
                <Grid container spacing={3}>
                    {/* Main Content */}
                    <Grid item xs={12} lg={8}>
                        {activeStep === 0 && (
                            /* Cart Items List */
                            <Paper sx={{ p: 3 }}>
                                {/* Select All */}
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, pb: 2, borderBottom: '1px solid #e0e0e0' }}>
                                    <Checkbox
                                        checked={allSelected}
                                        indeterminate={selectedItems.size > 0 && selectedItems.size < cart.length}
                                        onChange={(e) => handleSelectAll(e.target.checked)}
                                        sx={{ color: '#4CAF50', '&.Mui-checked': { color: '#4CAF50' } }}
                                    />
                                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                        Chọn tất cả ({cart.length} sản phẩm)
                                    </Typography>
                                </Box>

                                {/* Cart Items */}
                                {cart.map((item) => (
                                    <Card key={item.productId} sx={{ mb: 2, boxShadow: 1 }}>
                                        <CardContent sx={{ p: 2 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                                                <Checkbox
                                                    checked={selectedItems.has(item.productId)}
                                                    onChange={(e) => handleSelectItem(item.productId, e.target.checked)}
                                                    sx={{ color: '#4CAF50', '&.Mui-checked': { color: '#4CAF50' } }}
                                                />
                                                
                                                <Avatar
                                                    src={item.productImage}
                                                    alt={item.productName}
                                                    variant="rounded"
                                                    sx={{ width: 80, height: 80 }}
                                                />

                                                <Box sx={{ flex: 1 }}>
                                                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                                                        {item.productName}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                                        SKU: {item.productSKU}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                                        Còn lại: {item.stockQuantity} sản phẩm
                                                    </Typography>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                                            {item.price.toLocaleString('vi-VN')}đ
                                                        </Typography>
                                                        {item.originalPrice && item.originalPrice > item.price && (
                                                            <Typography
                                                                variant="body2"
                                                                sx={{ textDecoration: 'line-through', color: 'text.secondary' }}
                                                            >
                                                                {item.originalPrice.toLocaleString('vi-VN')}đ
                                                            </Typography>
                                                        )}
                                                    </Box>
                                                </Box>

                                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
                                                    {/* Quantity Controls */}
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                                                            disabled={item.quantity <= 1 || loading}
                                                        >
                                                            <Remove />
                                                        </IconButton>
                                                        <Typography sx={{ minWidth: 40, textAlign: 'center', px: 1 }}>
                                                            {item.quantity}
                                                        </Typography>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                                                            disabled={item.quantity >= item.stockQuantity || loading}
                                                        >
                                                            <Add />
                                                        </IconButton>
                                                    </Box>

                                                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                                        {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                                    </Typography>

                                                    <IconButton
                                                        onClick={() => handleRemoveItem(item.productId)}
                                                        disabled={loading}
                                                        sx={{ color: 'error.main' }}
                                                    >
                                                        <Delete />
                                                    </IconButton>
                                                </Box>
                                            </Box>

                                            {/* Stock Warning */}
                                            {item.stockQuantity <= 10 && (
                                                <Alert severity="warning" sx={{ mt: 2 }}>
                                                    Chỉ còn {item.stockQuantity} sản phẩm trong kho
                                                </Alert>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </Paper>
                        )}

                        {activeStep === 1 && (
                            /* Shipping Info */
                            <Paper sx={{ p: 3 }}>
                                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32', mb: 3 }}>
                                    Thông tin giao hàng
                                </Typography>

                                <Grid container spacing={3}>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Họ và tên"
                                            required
                                            value={shippingInfo.fullName}
                                            onChange={(e) => setShippingInfo(prev => ({ ...prev, fullName: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Số điện thoại"
                                            required
                                            value={shippingInfo.phone}
                                            onChange={(e) => setShippingInfo(prev => ({ ...prev, phone: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Email (tùy chọn)"
                                            type="email"
                                            value={shippingInfo.email}
                                            onChange={(e) => setShippingInfo(prev => ({ ...prev, email: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Địa chỉ cụ thể"
                                            required
                                            multiline
                                            rows={2}
                                            value={shippingInfo.address}
                                            onChange={(e) => setShippingInfo(prev => ({ ...prev, address: e.target.value }))}
                                            placeholder="Số nhà, tên đường..."
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={4}>
                                        <FormControl fullWidth required>
                                            <InputLabel>Tỉnh/Thành phố</InputLabel>
                                            <Select
                                                value={shippingInfo.city}
                                                label="Tỉnh/Thành phố"
                                                onChange={(e) => setShippingInfo(prev => ({ ...prev, city: e.target.value }))}
                                            >
                                                {vietnamCities.map((city) => (
                                                    <MenuItem key={city} value={city}>{city}</MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} sm={4}>
                                        <TextField
                                            fullWidth
                                            label="Quận/Huyện"
                                            required
                                            value={shippingInfo.district}
                                            onChange={(e) => setShippingInfo(prev => ({ ...prev, district: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={4}>
                                        <TextField
                                            fullWidth
                                            label="Phường/Xã"
                                            value={shippingInfo.ward}
                                            onChange={(e) => setShippingInfo(prev => ({ ...prev, ward: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Ghi chú giao hàng"
                                            multiline
                                            rows={3}
                                            value={shippingInfo.note}
                                            onChange={(e) => setShippingInfo(prev => ({ ...prev, note: e.target.value }))}
                                            placeholder="Thời gian giao hàng, yêu cầu đặc biệt..."
                                        />
                                    </Grid>
                                </Grid>

                                {/* Delivery Options */}
                                <Box sx={{ mt: 4 }}>
                                    <Typography variant="h6" gutterBottom>
                                        Phương thức giao hàng
                                    </Typography>
                                    <RadioGroup
                                        value={deliveryOption}
                                        onChange={(e) => setDeliveryOption(e.target.value)}
                                    >
                                        {deliveryOptions.map((option) => (
                                            <FormControlLabel
                                                key={option.id}
                                                value={option.id}
                                                control={<Radio />}
                                                label={
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                                                        <Box>
                                                            <Typography variant="subtitle1">{option.name}</Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                {option.time}
                                                            </Typography>
                                                        </Box>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                                            {option.fee.toLocaleString('vi-VN')}đ
                                                        </Typography>
                                                    </Box>
                                                }
                                                sx={{ 
                                                    mb: 1, 
                                                    border: '1px solid #e0e0e0', 
                                                    borderRadius: 1, 
                                                    p: 2, 
                                                    m: 0,
                                                    width: '100%'
                                                }}
                                            />
                                        ))}
                                    </RadioGroup>
                                </Box>
                            </Paper>
                        )}

                        {activeStep === 2 && (
                            /* Payment Method */
                            <Paper sx={{ p: 3 }}>
                                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32', mb: 3 }}>
                                    Phương thức thanh toán
                                </Typography>

                                <RadioGroup
                                    value={paymentMethod}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                >
                                    {paymentMethods.map((method) => (
                                        <Card
                                            key={method.id}
                                            sx={{
                                                mb: 2,
                                                border: paymentMethod === method.id ? '2px solid #4CAF50' : '1px solid #e0e0e0',
                                                cursor: 'pointer'
                                            }}
                                            onClick={() => setPaymentMethod(method.id)}
                                        >
                                            <CardContent sx={{ py: 2 }}>
                                                <FormControlLabel
                                                    value={method.id}
                                                    control={<Radio />}
                                                    label={
                                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                            {method.icon}
                                                            <Box>
                                                                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                                                    {method.name}
                                                                </Typography>
                                                                {method.fee > 0 && (
                                                                    <Typography variant="body2" color="text.secondary">
                                                                        Phí: {method.fee.toLocaleString('vi-VN')}đ
                                                                    </Typography>
                                                                )}
                                                            </Box>
                                                        </Box>
                                                    }
                                                    sx={{ m: 0, width: '100%' }}
                                                />
                                            </CardContent>
                                        </Card>
                                    ))}
                                </RadioGroup>

                                {paymentMethod === 'banking' && (
                                    <Alert severity="info" sx={{ mt: 2 }}>
                                        <Typography variant="subtitle2" gutterBottom>
                                            Thông tin chuyển khoản:
                                        </Typography>
                                        <Typography variant="body2">
                                            Ngân hàng: Vietcombank<br/>
                                            Số TK: 1234567890<br/>
                                            Chủ TK: MINI PLANT HUB<br/>
                                            Nội dung: Đơn hàng + Số điện thoại
                                        </Typography>
                                    </Alert>
                                )}
                            </Paper>
                        )}

                        {activeStep === 3 && (
                            /* Order Success */
                            <Paper sx={{ p: 4, textAlign: 'center' }}>
                                <CheckCircle sx={{ fontSize: 80, color: '#4CAF50', mb: 2 }} />
                                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                                    Đặt hàng thành công!
                                </Typography>
                                <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
                                    Cảm ơn bạn đã tin tưởng Mini Plant Hub
                                </Typography>
                                
                                <Alert severity="success" sx={{ mb: 3 }}>
                                    Chúng tôi sẽ liên hệ xác nhận đơn hàng trong thời gian sớm nhất.
                                </Alert>

                                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                                    <Button
                                        variant="contained"
                                        startIcon={<Receipt />}
                                        onClick={() => navigate('/orders')}
                                        sx={{
                                            bgcolor: '#4CAF50',
                                            '&:hover': { bgcolor: '#45a049' }
                                        }}
                                    >
                                        Xem đơn hàng
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        startIcon={<ShoppingCart />}
                                        onClick={() => navigate('/products')}
                                        sx={{ borderColor: '#4CAF50', color: '#4CAF50' }}
                                    >
                                        Tiếp tục mua sắm
                                    </Button>
                                </Box>
                            </Paper>
                        )}
                    </Grid>

                    {/* Order Summary Sidebar */}
                    <Grid item xs={12} lg={4}>
                        <Card sx={{ position: 'sticky', top: 20 }}>
                            <CardContent sx={{ p: 3 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 'bold', flex: 1 }}>
                                        Tóm tắt đơn hàng
                                    </Typography>
                                    <IconButton 
                                        onClick={() => setExpandSummary(!expandSummary)}
                                        size="small"
                                    >
                                        {expandSummary ? <ExpandLess /> : <ExpandMore />}
                                    </IconButton>
                                </Box>

                                <Collapse in={expandSummary}>
                                    {/* Promo Code */}
                                    <Box sx={{ mb: 3 }}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            placeholder="Mã giảm giá"
                                            value={promoCode}
                                            onChange={(e) => setPromoCode(e.target.value)}
                                            InputProps={{
                                                endAdornment: (
                                                    <Button 
                                                        size="small" 
                                                        onClick={handleApplyPromo}
                                                        disabled={isPromoApplied}
                                                    >
                                                        {isPromoApplied ? 'Đã áp dụng' : 'Áp dụng'}
                                                    </Button>
                                                )
                                            }}
                                        />
                                        {isPromoApplied && (
                                            <Alert severity="success" sx={{ mt: 1 }}>
                                                Đã áp dụng mã giảm giá PLANT10 (10%)
                                            </Alert>
                                        )}
                                    </Box>

                                    {/* Order Details */}
                                    <Box sx={{ mb: 3 }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                            <Typography>Tạm tính ({totals.itemCount} sản phẩm):</Typography>
                                            <Typography>{totals.subtotal.toLocaleString('vi-VN')}đ</Typography>
                                        </Box>

                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                            <Typography>Phí vận chuyển:</Typography>
                                            <Typography>{totals.deliveryFee.toLocaleString('vi-VN')}đ</Typography>
                                        </Box>

                                        {totals.promoDiscount > 0 && (
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                                <Typography>Giảm giá:</Typography>
                                                <Typography color="success.main">
                                                    -{totals.promoDiscount.toLocaleString('vi-VN')}đ
                                                </Typography>
                                            </Box>
                                        )}
                                    </Box>

                                    <Divider sx={{ my: 2 }} />

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                            Tổng cộng:
                                        </Typography>
                                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                            {totals.total.toLocaleString('vi-VN')}đ
                                        </Typography>
                                    </Box>
                                </Collapse>

                                {/* Action Buttons */}
                                {activeStep < 3 && (
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        {activeStep === 0 && totals.itemCount > 0 && (
                                            <Button
                                                variant="contained"
                                                fullWidth
                                                size="large"
                                                onClick={() => setActiveStep(1)}
                                                sx={{
                                                    bgcolor: '#4CAF50',
                                                    '&:hover': { bgcolor: '#45a049' },
                                                    py: 1.5
                                                }}
                                            >
                                                Tiến hành thanh toán ({totals.itemCount} sản phẩm)
                                            </Button>
                                        )}

                                        {activeStep === 1 && (
                                            <Button
                                                variant="contained"
                                                fullWidth
                                                size="large"
                                                onClick={() => setActiveStep(2)}
                                                sx={{
                                                    bgcolor: '#4CAF50',
                                                    '&:hover': { bgcolor: '#45a049' },
                                                    py: 1.5
                                                }}
                                            >
                                                Tiếp tục
                                            </Button>
                                        )}

                                        {activeStep === 2 && (
                                            <Button
                                                variant="contained"
                                                fullWidth
                                                size="large"
                                                onClick={handlePlaceOrder}
                                                disabled={loading}
                                                sx={{
                                                    bgcolor: '#4CAF50',
                                                    '&:hover': { bgcolor: '#45a049' },
                                                    py: 1.5
                                                }}
                                            >
                                                {loading ? (
                                                    <CircularProgress size={24} color="inherit" />
                                                ) : (
                                                    `Đặt hàng (${totals.total.toLocaleString('vi-VN')}đ)`
                                                )}
                                            </Button>
                                        )}

                                        {activeStep > 0 && (
                                            <Button
                                                variant="outlined"
                                                fullWidth
                                                onClick={() => setActiveStep(prev => prev - 1)}
                                                sx={{ borderColor: '#4CAF50', color: '#4CAF50' }}
                                            >
                                                Quay lại
                                            </Button>
                                        )}
                                    </Box>
                                )}

                                {/* Security Info */}
                                <Box sx={{ mt: 3, textAlign: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 2 }}>
                                        <Security sx={{ color: '#4CAF50' }} />
                                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                            Thanh toán được bảo mật 100%
                                        </Typography>
                                    </Box>
                                    
                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                                        🚚 Giao hàng trong 2-3 ngày làm việc<br/>
                                        📞 Hỗ trợ 24/7: 1900-xxxx<br/>
                                        🔒 Thanh toán an toàn & bảo mật
                                    </Typography>

                                    <Button
                                        variant="outlined"
                                        startIcon={<Chat />}
                                        fullWidth
                                        sx={{ borderColor: '#4CAF50', color: '#4CAF50' }}
                                    >
                                        Cần hỗ trợ? Chat với chúng tôi
                                    </Button>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            )}

            {/* Chat FAB */}
            <Fab
                color="primary"
                sx={{
                    position: 'fixed',
                    bottom: 16,
                    right: 16,
                    bgcolor: '#4CAF50',
                    '&:hover': { bgcolor: '#45a049' }
                }}
            >
                <Chat />
            </Fab>

            {/* Snackbar Notifications */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.severity}
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default AddToCart;
