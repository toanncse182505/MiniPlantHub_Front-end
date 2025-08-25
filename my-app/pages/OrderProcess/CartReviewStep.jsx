import React from 'react';
import {
    Box, Typography, Grid, Card, CardMedia, CardContent,
    IconButton, TextField, Divider, Chip, Alert
} from '@mui/material';
import { Add, Remove, Delete, LocalOffer } from '@mui/icons-material';

const CartReviewStep = ({ cart, orderTotals, updateCartQuantity, removeFromCart }) => {
    const handleQuantityChange = (productId, newQuantity) => {
        if (newQuantity >= 1) {
            updateCartQuantity(productId, newQuantity);
        }
    };

    if (cart.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                    Giỏ hàng trống
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Thêm sản phẩm vào giỏ hàng để tiếp tục đặt hàng
                </Typography>
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                Xem lại giỏ hàng
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Kiểm tra lại sản phẩm trước khi tiếp tục
            </Typography>

            <Grid container spacing={3}>
                {/* Cart Items */}
                <Grid item xs={12} md={8}>
                    {cart.map((item) => (
                        <Card key={item.id} sx={{ mb: 2, boxShadow: 1 }}>
                            <Box sx={{ display: 'flex', p: 2 }}>
                                <CardMedia
                                    component="img"
                                    sx={{ width: 100, height: 100, borderRadius: 1 }}
                                    image={item.img}
                                    alt={item.name}
                                />
                                <CardContent sx={{ flex: 1, pb: '16px !important' }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <Box sx={{ flex: 1 }}>
                                            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                                                {item.name}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                                SKU: {item.sku || `SP${item.id.toString().padStart(3, '0')}`}
                                            </Typography>
                                            <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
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

                                        {/* Quantity Controls */}
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <IconButton
                                                size="small"
                                                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                            >
                                                <Remove />
                                            </IconButton>
                                            <TextField
                                                size="small"
                                                value={item.quantity}
                                                onChange={(e) => {
                                                    const value = parseInt(e.target.value);
                                                    if (!isNaN(value) && value > 0) {
                                                        handleQuantityChange(item.id, value);
                                                    }
                                                }}
                                                sx={{ width: 60 }}
                                                inputProps={{
                                                    min: 1,
                                                    max: item.stock,
                                                    style: { textAlign: 'center' }
                                                }}
                                            />
                                            <IconButton
                                                size="small"
                                                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                                disabled={item.quantity >= item.stock}
                                            >
                                                <Add />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                color="error"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                <Delete />
                                            </IconButton>
                                        </Box>
                                    </Box>

                                    {/* Stock Warning */}
                                    {item.stock <= 10 && (
                                        <Alert severity="warning" sx={{ mt: 1 }}>
                                            Chỉ còn {item.stock} sản phẩm trong kho
                                        </Alert>
                                    )}

                                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                            Thành tiền: {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Box>
                        </Card>
                    ))}
                </Grid>

                {/* Order Summary */}
                <Grid item xs={12} md={4}>
                    <Card sx={{ position: 'sticky', top: 20 }}>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                Tóm tắt đơn hàng
                            </Typography>

                            <Box sx={{ mb: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography>Tạm tính ({cart.length} sản phẩm):</Typography>
                                    <Typography>{orderTotals.subtotal.toLocaleString('vi-VN')}đ</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography>Phí vận chuyển:</Typography>
                                    <Typography>
                                        {orderTotals.shippingFee === 0 ? (
                                            <Chip
                                                label="Miễn phí"
                                                size="small"
                                                color="success"
                                                icon={<LocalOffer />}
                                            />
                                        ) : (
                                            `${orderTotals.shippingFee.toLocaleString('vi-VN')}đ`
                                        )}
                                    </Typography>
                                </Box>

                                {orderTotals.discount > 0 && (
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography>Giảm giá:</Typography>
                                        <Typography color="success.main">
                                            -{orderTotals.discount.toLocaleString('vi-VN')}đ
                                        </Typography>
                                    </Box>
                                )}
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                    Tổng cộng:
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                    {orderTotals.total.toLocaleString('vi-VN')}đ
                                </Typography>
                            </Box>

                            {/* Free Shipping Notice */}
                            {orderTotals.subtotal < 500000 && (
                                <Alert severity="info" sx={{ mt: 2 }}>
                                    Mua thêm {(500000 - orderTotals.subtotal).toLocaleString('vi-VN')}đ để được miễn phí vận chuyển
                                </Alert>
                            )}
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default CartReviewStep;
