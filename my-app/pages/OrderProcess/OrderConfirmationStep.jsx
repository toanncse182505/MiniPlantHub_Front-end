import React from 'react';
import {
    Box, Typography, Grid, Card, CardContent, Divider,
    List, ListItem, ListItemAvatar, ListItemText,
    Avatar, Chip, Alert
} from '@mui/material';
import {
    Assignment, LocationOn, Payment, Note,
    CheckCircle, LocalShipping
} from '@mui/icons-material';

const OrderConfirmationStep = ({
    cart,
    shippingInfo,
    paymentMethod,
    customerNotes,
    orderTotals
}) => {

    const getPaymentMethodName = (method) => {
        const methods = {
            cod: 'Thanh toán khi nhận hàng (COD)',
            banking: 'Chuyển khoản ngân hàng',
            momo: 'Ví điện tử MoMo',
            credit: 'Thẻ tín dụng/ghi nợ'
        };
        return methods[method] || method;
    };

    return (
        <Box>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                Xác nhận đơn hàng
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Vui lòng kiểm tra lại thông tin trước khi đặt hàng
            </Typography>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    {/* Products List */}
                    <Card sx={{ mb: 3 }}>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Assignment color="primary" />
                                Sản phẩm đã đặt ({cart.length} sản phẩm)
                            </Typography>

                            <List>
                                {cart.map((item, index) => (
                                    <React.Fragment key={item.id}>
                                        <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                                            <ListItemAvatar>
                                                <Avatar
                                                    src={item.img}
                                                    alt={item.name}
                                                    variant="rounded"
                                                    sx={{ width: 60, height: 60 }}
                                                />
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                        <Box sx={{ flex: 1 }}>
                                                            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                                                {item.name}
                                                            </Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                Đơn giá: {item.price.toLocaleString('vi-VN')}đ
                                                            </Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                Số lượng: {item.quantity}
                                                            </Typography>
                                                        </Box>
                                                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                                            {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                                        </Typography>
                                                    </Box>
                                                }
                                            />
                                        </ListItem>
                                        {index < cart.length - 1 && <Divider />}
                                    </React.Fragment>
                                ))}
                            </List>
                        </CardContent>
                    </Card>

                    {/* Shipping Information */}
                    <Card sx={{ mb: 3 }}>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <LocationOn color="primary" />
                                Thông tin giao hàng
                            </Typography>

                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="subtitle2" color="text.secondary">
                                        Người nhận
                                    </Typography>
                                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                        {shippingInfo.fullName}
                                    </Typography>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="subtitle2" color="text.secondary">
                                        Số điện thoại
                                    </Typography>
                                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                        {shippingInfo.phone}
                                    </Typography>
                                </Grid>
                                {shippingInfo.email && (
                                    <Grid item xs={12}>
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Email
                                        </Typography>
                                        <Typography variant="body1">
                                            {shippingInfo.email}
                                        </Typography>
                                    </Grid>
                                )}
                                <Grid item xs={12}>
                                    <Typography variant="subtitle2" color="text.secondary">
                                        Địa chỉ giao hàng
                                    </Typography>
                                    <Typography variant="body1">
                                        {shippingInfo.address}
                                        {shippingInfo.ward && `, ${shippingInfo.ward}`}
                                        {shippingInfo.district && `, ${shippingInfo.district}`}
                                        {shippingInfo.city && `, ${shippingInfo.city}`}
                                    </Typography>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Payment & Notes */}
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Payment color="primary" />
                                Thanh toán & Ghi chú
                            </Typography>

                            <Box sx={{ mb: 2 }}>
                                <Typography variant="subtitle2" color="text.secondary">
                                    Phương thức thanh toán
                                </Typography>
                                <Chip
                                    label={getPaymentMethodName(paymentMethod)}
                                    color="primary"
                                    variant="outlined"
                                />
                            </Box>

                            {customerNotes && (
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                        <Note fontSize="small" />
                                        Ghi chú đơn hàng
                                    </Typography>
                                    <Typography variant="body1">
                                        {customerNotes}
                                    </Typography>
                                </Box>
                            )}
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    {/* Final Order Summary */}
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                Tóm tắt đơn hàng
                            </Typography>

                            <Box sx={{ mb: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography>Tạm tính:</Typography>
                                    <Typography>{orderTotals.subtotal.toLocaleString('vi-VN')}đ</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography>Phí vận chuyển:</Typography>
                                    <Typography>
                                        {orderTotals.shippingFee === 0 ? 'Miễn phí' : 
                                         `${orderTotals.shippingFee.toLocaleString('vi-VN')}đ`}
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

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                    Tổng cộng:
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                    {orderTotals.total.toLocaleString('vi-VN')}đ
                                </Typography>
                            </Box>

                            <Alert severity="success" icon={<CheckCircle />}>
                                <Typography variant="body2">
                                    Đơn hàng sẽ được xử lý trong vòng 24h và giao trong 2-3 ngày làm việc
                                </Typography>
                            </Alert>

                            <Alert severity="info" sx={{ mt: 2 }} icon={<LocalShipping />}>
                                <Typography variant="body2">
                                    Bạn sẽ nhận được SMS xác nhận và theo dõi đơn hàng qua số điện thoại đã cung cấp
                                </Typography>
                            </Alert>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default OrderConfirmationStep;
