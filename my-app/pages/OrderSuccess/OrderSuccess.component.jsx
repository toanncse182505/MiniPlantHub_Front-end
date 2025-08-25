import React from 'react';
import {
    Container, Box, Typography, Paper, Button, Stack, Alert, Card, CardContent
} from '@mui/material';
import {
    CheckCircle, Home, Receipt, ShoppingBag
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const OrderSuccess = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const orderId = location.state?.orderId || 'N/A';
    const total = location.state?.total || 0;
    const orderDetails = location.state?.orderDetails;

    return (
        <Container maxWidth="md" sx={{ py: 8 }}>
            <Paper sx={{ p: 6, textAlign: 'center' }}>
                {/* Success Icon */}
                <CheckCircle 
                    sx={{ 
                        fontSize: 100, 
                        color: '#4CAF50', 
                        mb: 2,
                        animation: 'pulse 2s infinite'
                    }} 
                />

                <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    Đặt hàng thành công!
                </Typography>

                <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
                    Cảm ơn bạn đã mua sắm tại Mini Plant Hub
                </Typography>

                {/* Order Info */}
                <Card sx={{ maxWidth: 500, mx: 'auto', mb: 4 }}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>
                            Thông tin đơn hàng
                        </Typography>
                        <Box sx={{ textAlign: 'left' }}>
                            <Typography variant="body1" sx={{ mb: 1 }}>
                                <strong>Mã đơn hàng:</strong> {orderId}
                            </Typography>
                            <Typography variant="body1" sx={{ mb: 1 }}>
                                <strong>Tổng tiền:</strong> {total.toLocaleString('vi-VN')}đ
                            </Typography>
                            <Typography variant="body1">
                                <strong>Thời gian:</strong> {new Date().toLocaleString('vi-VN')}
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>

                <Alert severity="success" sx={{ mb: 4, mx: 'auto', maxWidth: 500 }}>
                    Chúng tôi sẽ gửi email xác nhận và cập nhật trạng thái đơn hàng cho bạn.
                    Đơn hàng sẽ được giao trong 2-3 ngày làm việc.
                </Alert>

                {/* Action Buttons */}
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
                    <Button
                        variant="contained"
                        startIcon={<Home />}
                        onClick={() => navigate('/')}
                        sx={{
                            bgcolor: '#4CAF50',
                            '&:hover': { bgcolor: '#45a049' },
                            px: 4,
                            py: 1.5
                        }}
                    >
                        Về trang chủ
                    </Button>

                    <Button
                        variant="outlined"
                        startIcon={<Receipt />}
                        onClick={() => navigate('/orders')}
                        sx={{
                            borderColor: '#4CAF50',
                            color: '#4CAF50',
                            px: 4,
                            py: 1.5,
                            '&:hover': {
                                borderColor: '#45a049',
                                color: '#45a049',
                                bgcolor: 'rgba(76, 175, 80, 0.04)'
                            }
                        }}
                    >
                        Xem đơn hàng
                    </Button>

                    <Button
                        variant="text"
                        startIcon={<ShoppingBag />}
                        onClick={() => navigate('/products')}
                        sx={{
                            color: '#4CAF50',
                            px: 4,
                            py: 1.5,
                            '&:hover': {
                                bgcolor: 'rgba(76, 175, 80, 0.04)'
                            }
                        }}
                    >
                        Tiếp tục mua sắm
                    </Button>
                </Stack>

                <style jsx>{`
                    @keyframes pulse {
                        0% { transform: scale(1); }
                        50% { transform: scale(1.05); }
                        100% { transform: scale(1); }
                    }
                `}</style>
            </Paper>
        </Container>
    );
};

export default OrderSuccess;

