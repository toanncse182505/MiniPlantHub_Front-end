import React from 'react';
import { Paper, Typography, Box, TextField, Button, Alert, Divider } from '@mui/material';
import { CheckCircle, Security, Verified, Chat } from '@mui/icons-material';

const OrderSummary = ({
    filteredCartItems, subtotal, deliveryFee, promoDiscount, total, isPromoApplied, promoCode, setPromoCode, handleApplyPromo,
    activeStep, setActiveStep, handlePlaceOrder, allSelected, cart, showOrderSuccess
}) => (
    <Paper sx={{ p: 3, position: 'sticky', top: 20 }}>
        <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
            <CheckCircle sx={{ mr: 1, color: '#4CAF50' }} />
            Tóm tắt đơn hàng
        </Typography>
        {/* Promo Code */}
        <Box sx={{ mb: 3 }}>
            <TextField
                fullWidth
                size="small"
                placeholder="Nhập mã giảm giá"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                InputProps={{
                    endAdornment: (
                        <Button
                            size="small"
                            onClick={handleApplyPromo}
                            disabled={isPromoApplied}
                            sx={{ color: '#4CAF50' }}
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
        <Divider sx={{ mb: 2 }} />
        {/* Order Details */}
        <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Tạm tính ({filteredCartItems.length} sản phẩm):</Typography>
                <Typography>{subtotal.toLocaleString('vi-VN')}đ</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Phí vận chuyển:</Typography>
                <Typography>{deliveryFee.toLocaleString('vi-VN')}đ</Typography>
            </Box>
            {isPromoApplied && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography color="success.main">Giảm giá:</Typography>
                    <Typography color="success.main">-{promoDiscount.toLocaleString('vi-VN')}đ</Typography>
                </Box>
            )}
        </Box>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Tổng cộng:</Typography>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                {total.toLocaleString('vi-VN')}đ
            </Typography>
        </Box>
        {/* Action Buttons */}
        {activeStep === 0 ? (
            <Button
                fullWidth
                variant="contained"
                size="large"
                disabled={filteredCartItems.length === 0}
                onClick={() => setActiveStep(1)}
                sx={{
                    backgroundColor: '#4CAF50',
                    '&:hover': { backgroundColor: '#45a049' },
                    py: 1.5
                }}
            >
                Tiến hành thanh toán ({filteredCartItems.length} sản phẩm)
            </Button>
        ) : activeStep === 1 ? (
            <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handlePlaceOrder}
                sx={{
                    backgroundColor: '#4CAF50',
                    '&:hover': { backgroundColor: '#45a049' },
                    py: 1.5
                }}
            >
                <Security sx={{ mr: 1 }} />
                Đặt hàng ({total.toLocaleString('vi-VN')}đ)
            </Button>
        ) : null}
        {/* Security Info */}
        <Box sx={{ mt: 2, p: 2, bgcolor: '#f8f9fa', borderRadius: 1 }}>
            <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                <Verified sx={{ mr: 1, fontSize: 16, color: '#4CAF50' }} />
                Thanh toán được bảo mật 100%
            </Typography>
        </Box>
        {/* Support Info */}
        <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Cần hỗ trợ? Liên hệ ngay
            </Typography>
            <Button variant="outlined" size="small" startIcon={<Chat />} sx={{ borderColor: '#4CAF50', color: '#4CAF50' }}>
                Chat với chúng tôi
            </Button>
        </Box>
    </Paper>
);

export default OrderSummary; 