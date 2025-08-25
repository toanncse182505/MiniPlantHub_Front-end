import React, { useState, useEffect } from 'react';
import {
    Container, Box, Typography, Paper, Stack, Button, TextField,
    Grid, Card, CardContent, Divider, Alert, Stepper, Step, StepLabel,
    FormControl, InputLabel, Select, MenuItem, RadioGroup, FormControlLabel,
    Radio, Chip, Avatar, IconButton, CircularProgress, Snackbar
} from '@mui/material';
import {
    ShoppingCart, LocalShipping, Payment, CheckCircle,
    ArrowBack, Delete, Add, Remove
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

// Import order service
import { 
    createOrderFromItems, 
    calculateOrderTotals, 
    getAuthData 
} from '../../services/orderService';

const steps = ['Thông tin đơn hàng', 'Địa chỉ giao hàng', 'Thanh toán', 'Xác nhận'];

const OrderProcess = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeStep, setActiveStep] = useState(0);
    const [orderItems, setOrderItems] = useState([]);
    const [isBuyNow, setIsBuyNow] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

    // Form states
    const [customerInfo, setCustomerInfo] = useState({
        fullName: '',
        phone: '',
        email: ''
    });

    const [shippingAddress, setShippingAddress] = useState({
        address: '',
        city: '',
        district: '',
        ward: '',
        note: ''
    });

    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [deliveryMethod, setDeliveryMethod] = useState('standard');

    // Check authentication on component mount
    useEffect(() => {
        const authData = getAuthData();
        if (!authData || !authData.token) {
            setError('Vui lòng đăng nhập để đặt hàng');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
            return;
        }

        // Check if this is a buy now flow
        if (location.state?.isBuyNow && location.state?.buyNowItems) {
            setIsBuyNow(true);
            setOrderItems(location.state.buyNowItems);
        } else {
            // Regular cart flow - you can implement this later
            setIsBuyNow(false);
            setOrderItems([]);
        }
    }, [location.state, navigate]);

    const showSnackbar = (message, severity = 'info') => {
        setSnackbar({ open: true, message, severity });
    };

    const handleNext = () => {
        if (activeStep === steps.length - 1) {
            handleSubmitOrder();
        } else {
            setActiveStep((prevStep) => prevStep + 1);
        }
    };

    const handleBack = () => {
        setActiveStep((prevStep) => prevStep - 1);
    };

    const handleQuantityChange = (itemId, newQuantity) => {
        if (newQuantity >= 1) {
            setOrderItems(prev => prev.map(item =>
                item.id === itemId ? { ...item, quantity: newQuantity } : item
            ));
        }
    };

    const removeItem = (itemId) => {
        setOrderItems(prev => prev.filter(item => item.id !== itemId));
    };

    const totals = calculateOrderTotals(orderItems);

    const handleSubmitOrder = async () => {
        try {
            setLoading(true);
            setError('');

            // Validate required fields
            if (!customerInfo.fullName.trim()) {
                setError('Vui lòng nhập họ tên');
                return;
            }
            if (!customerInfo.phone.trim()) {
                setError('Vui lòng nhập số điện thoại');
                return;
            }
            if (!shippingAddress.address.trim()) {
                setError('Vui lòng nhập địa chỉ giao hàng');
                return;
            }
            if (!shippingAddress.city.trim()) {
                setError('Vui lòng chọn tỉnh/thành phố');
                return;
            }
            if (!shippingAddress.district.trim()) {
                setError('Vui lòng nhập quận/huyện');
                return;
            }

            // Prepare order data matching Backend DTO
            const orderData = {
                items: orderItems,
                shippingAddress: [
                    shippingAddress.address,
                    shippingAddress.ward,
                    shippingAddress.district,
                    shippingAddress.city
                ].filter(Boolean).join(', '),
                customerNotes: [
                    `Người nhận: ${customerInfo.fullName}`,
                    `SĐT: ${customerInfo.phone}`,
                    customerInfo.email ? `Email: ${customerInfo.email}` : '',
                    `Phương thức thanh toán: ${getPaymentMethodName(paymentMethod)}`,
                    `Phương thức giao hàng: ${deliveryMethod === 'express' ? 'Nhanh' : 'Tiêu chuẩn'}`,
                    shippingAddress.note ? `Ghi chú: ${shippingAddress.note}` : ''
                ].filter(Boolean).join(' | ')
            };

            console.log('Submitting order:', orderData);

            // Call Backend API
            const result = await createOrderFromItems(orderData);
            
            showSnackbar('Đặt hàng thành công!', 'success');

            // Navigate to success page
            navigate('/order-success', {
                state: {
                    orderId: result.order?.OrderNumber || result.order?.Id || `ORD${Date.now()}`,
                    total: result.order?.TotalAmount || totals.total,
                    orderDetails: result.order
                }
            });

        } catch (err) {
            console.error('Order creation failed:', err);
            setError(err.message || 'Có lỗi xảy ra khi đặt hàng');
            showSnackbar('Đặt hàng thất bại', 'error');
        } finally {
            setLoading(false);
        }
    };

    const getPaymentMethodName = (method) => {
        const methods = {
            cod: 'Thanh toán khi nhận hàng (COD)',
            banking: 'Chuyển khoản ngân hàng',
            momo: 'Ví MoMo'
        };
        return methods[method] || method;
    };

    if (orderItems.length === 0 && !loading) {
        return (
            <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
                <Paper sx={{ p: 4 }}>
                    <Typography variant="h5" gutterBottom color="text.secondary">
                        Giỏ hàng trống
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        Không có sản phẩm nào để thanh toán
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={() => navigate('/products')}
                        sx={{ bgcolor: '#4CAF50', '&:hover': { bgcolor: '#45a049' } }}
                    >
                        Tiếp tục mua sắm
                    </Button>
                </Paper>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Header */}
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(-1)}
                    sx={{ color: '#4CAF50' }}
                >
                    Quay lại
                </Button>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    {isBuyNow ? 'Mua Ngay' : 'Thanh Toán'}
                </Typography>
            </Stack>

            {/* Error Alert */}
            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                    {error}
                </Alert>
            )}

            {/* Stepper */}
            <Paper sx={{ p: 3, mb: 3 }}>
                <Stepper activeStep={activeStep} alternativeLabel>
                    {steps.map((label) => (
                        <Step key={label}>
                            <StepLabel>{label}</StepLabel>
                        </Step>
                    ))}
                </Stepper>
            </Paper>

            <Grid container spacing={3}>
                {/* Main Content */}
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 4, minHeight: 400 }}>
                        {/* Step 0: Order Items */}
                        {activeStep === 0 && (
                            <Box>
                                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                                    Thông tin đơn hàng
                                </Typography>
                                {orderItems.map((item) => (
                                    <Card key={item.id} sx={{ mb: 2 }}>
                                        <CardContent>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                <Avatar
                                                    src={item.img}
                                                    alt={item.name}
                                                    variant="rounded"
                                                    sx={{ width: 60, height: 60 }}
                                                />
                                                <Box sx={{ flex: 1 }}>
                                                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                                        {item.name}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {item.price.toLocaleString('vi-VN')}đ
                                                    </Typography>
                                                </Box>
                                                
                                                {/* Quantity Controls */}
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <IconButton
                                                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <Remove />
                                                    </IconButton>
                                                    <TextField
                                                        value={item.quantity}
                                                        onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                                                        inputProps={{
                                                            min: 1,
                                                            max: item.stock,
                                                            style: { textAlign: 'center', width: 50 }
                                                        }}
                                                        sx={{ width: 80 }}
                                                    />
                                                    <IconButton
                                                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                                        disabled={item.quantity >= item.stock}
                                                    >
                                                        <Add />
                                                    </IconButton>
                                                </Box>

                                                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50', minWidth: 120, textAlign: 'right' }}>
                                                    {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                                </Typography>

                                                <IconButton
                                                    onClick={() => removeItem(item.id)}
                                                    color="error"
                                                >
                                                    <Delete />
                                                </IconButton>
                                            </Box>
                                        </CardContent>
                                    </Card>
                                ))}
                            </Box>
                        )}

                        {/* Step 1: Shipping Address */}
                        {activeStep === 1 && (
                            <Box>
                                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                                    Địa chỉ giao hàng
                                </Typography>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Họ và tên"
                                            required
                                            value={customerInfo.fullName}
                                            onChange={(e) => setCustomerInfo(prev => ({ ...prev, fullName: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Số điện thoại"
                                            required
                                            value={customerInfo.phone}
                                            onChange={(e) => setCustomerInfo(prev => ({ ...prev, phone: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Email (tùy chọn)"
                                            type="email"
                                            value={customerInfo.email}
                                            onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Địa chỉ cụ thể"
                                            required
                                            multiline
                                            rows={2}
                                            value={shippingAddress.address}
                                            onChange={(e) => setShippingAddress(prev => ({ ...prev, address: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={4}>
                                        <TextField
                                            fullWidth
                                            label="Tỉnh/Thành phố"
                                            required
                                            value={shippingAddress.city}
                                            onChange={(e) => setShippingAddress(prev => ({ ...prev, city: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={4}>
                                        <TextField
                                            fullWidth
                                            label="Quận/Huyện"
                                            required
                                            value={shippingAddress.district}
                                            onChange={(e) => setShippingAddress(prev => ({ ...prev, district: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={4}>
                                        <TextField
                                            fullWidth
                                            label="Phường/Xã"
                                            value={shippingAddress.ward}
                                            onChange={(e) => setShippingAddress(prev => ({ ...prev, ward: e.target.value }))}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Ghi chú giao hàng"
                                            multiline
                                            rows={2}
                                            value={shippingAddress.note}
                                            onChange={(e) => setShippingAddress(prev => ({ ...prev, note: e.target.value }))}
                                        />
                                    </Grid>
                                </Grid>
                            </Box>
                        )}

                        {/* Step 2: Payment */}
                        {activeStep === 2 && (
                            <Box>
                                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                                    Phương thức thanh toán
                                </Typography>
                                
                                <RadioGroup
                                    value={paymentMethod}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    sx={{ mb: 3 }}
                                >
                                    <FormControlLabel
                                        value="cod"
                                        control={<Radio />}
                                        label="Thanh toán khi nhận hàng (COD)"
                                    />
                                    <FormControlLabel
                                        value="banking"
                                        control={<Radio />}
                                        label="Chuyển khoản ngân hàng"
                                    />
                                    <FormControlLabel
                                        value="momo"
                                        control={<Radio />}
                                        label="Ví MoMo"
                                    />
                                </RadioGroup>

                                <Typography variant="h6" gutterBottom>
                                    Phương thức giao hàng
                                </Typography>
                                <RadioGroup
                                    value={deliveryMethod}
                                    onChange={(e) => setDeliveryMethod(e.target.value)}
                                >
                                    <FormControlLabel
                                        value="standard"
                                        control={<Radio />}
                                        label={`Giao hàng tiêu chuẩn (2-3 ngày) - ${(30000).toLocaleString('vi-VN')}đ`}
                                    />
                                    <FormControlLabel
                                        value="express"
                                        control={<Radio />}
                                        label={`Giao hàng nhanh (1-2 ngày) - ${(50000).toLocaleString('vi-VN')}đ`}
                                    />
                                </RadioGroup>
                            </Box>
                        )}

                        {/* Step 3: Confirmation */}
                        {activeStep === 3 && (
                            <Box>
                                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                                    Xác nhận đơn hàng
                                </Typography>
                                <Alert severity="info" sx={{ mb: 3 }}>
                                    Vui lòng kiểm tra lại thông tin đơn hàng trước khi xác nhận
                                </Alert>

                                <Box sx={{ mb: 3 }}>
                                    <Typography variant="h6" gutterBottom>
                                        Thông tin khách hàng:
                                    </Typography>
                                    <Typography>Họ tên: {customerInfo.fullName}</Typography>
                                    <Typography>SĐT: {customerInfo.phone}</Typography>
                                    {customerInfo.email && <Typography>Email: {customerInfo.email}</Typography>}
                                </Box>

                                <Box sx={{ mb: 3 }}>
                                    <Typography variant="h6" gutterBottom>
                                        Địa chỉ giao hàng:
                                    </Typography>
                                    <Typography>
                                        {[
                                            shippingAddress.address,
                                            shippingAddress.ward,
                                            shippingAddress.district,
                                            shippingAddress.city
                                        ].filter(Boolean).join(', ')}
                                    </Typography>
                                </Box>

                                <Box>
                                    <Typography variant="h6" gutterBottom>
                                        Sản phẩm:
                                    </Typography>
                                    {orderItems.map((item) => (
                                        <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                            <Typography>{item.name} x{item.quantity}</Typography>
                                            <Typography sx={{ fontWeight: 'bold' }}>
                                                {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                            </Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        )}

                        {/* Loading Overlay */}
                        {loading && (
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    bgcolor: 'rgba(255, 255, 255, 0.8)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 1000
                                }}
                            >
                                <Box sx={{ textAlign: 'center' }}>
                                    <CircularProgress size={60} sx={{ color: '#4CAF50', mb: 2 }} />
                                    <Typography variant="h6" color="text.secondary">
                                        Đang xử lý đơn hàng...
                                    </Typography>
                                </Box>
                            </Box>
                        )}
                    </Paper>
                </Grid>

                {/* Order Summary */}
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3, position: 'sticky', top: 20 }}>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Tóm tắt đơn hàng
                        </Typography>

                        {orderItems.map((item) => (
                            <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                <Typography variant="body2">{item.name} x{item.quantity}</Typography>
                                <Typography variant="body2">
                                    {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                </Typography>
                            </Box>
                        ))}

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography>Tạm tính:</Typography>
                            <Typography>{totals.subtotal.toLocaleString('vi-VN')}đ</Typography>
                        </Box>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography>Phí vận chuyển:</Typography>
                            <Typography>{totals.shippingFee.toLocaleString('vi-VN')}đ</Typography>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Tổng cộng:</Typography>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                {totals.total.toLocaleString('vi-VN')}đ
                            </Typography>
                        </Box>

                        {/* Navigation Buttons */}
                        <Stack spacing={2}>
                            <Button
                                variant="contained"
                                onClick={handleNext}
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
                                    activeStep === steps.length - 1 ? 'Đặt hàng ngay' : 'Tiếp tục'
                                )}
                            </Button>

                            {activeStep > 0 && (
                                <Button
                                    variant="outlined"
                                    onClick={handleBack}
                                    disabled={loading}
                                    sx={{ borderColor: '#4CAF50', color: '#4CAF50' }}
                                >
                                    Quay lại
                                </Button>
                            )}
                        </Stack>
                    </Paper>
                </Grid>
            </Grid>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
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

export default OrderProcess;
