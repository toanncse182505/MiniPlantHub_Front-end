import React from 'react';
import {
    Box, Typography, Card, CardContent, Button,
    Divider, Chip, Alert
} from '@mui/material';
import {
    CheckCircle, Receipt, Smartphone, Email,
    LocalShipping, Home, ShoppingCart
} from '@mui/icons-material';

const OrderSuccessStep = ({ orderResult, orderTotals }) => {
    return (
        <Box sx={{ textAlign: 'center', py: 4 }}>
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
                Cảm ơn bạn đã tin tưởng và mua sắm tại Mini Plant Hub
            </Typography>

            {/* Order Info Card */}
            <Card sx={{ maxWidth: 600, mx: 'auto', mb: 4, textAlign: 'left' }}>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Receipt color="primary" />
                        Thông tin đơn hàng
                    </Typography>

                    <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                            Mã đơn hàng
                        </Typography>
                        <Chip 
                            label={orderResult?.order?.orderNumber || `#${orderResult?.order?.id}`}
                            color="primary"
                            sx={{ fontFamily: 'monospace', fontWeight: 'bold' }}
                        />
                    </Box>

                    <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                            Thời gian đặt hàng
                        </Typography>
                        <Typography variant="body1">
                            {new Date().toLocaleString('vi-VN')}
                        </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                            Tổng tiền
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                            {orderTotals?.total?.toLocaleString('vi-VN')}đ
                        </Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    {/* Next Steps */}
                    <Typography variant="h6" gutterBottom>
                        Các bước tiếp theo:
                    </Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <Alert severity="info" icon={<Smartphone />}>
                            <Typography variant="body2">
                                <strong>SMS xác nhận:</strong> Bạn sẽ nhận được tin nhắn xác nhận đơn hàng trong vài phút tới
                            </Typography>
                        </Alert>

                        <Alert severity="info" icon={<Email />}>
                            <Typography variant="body2">
                                <strong>Email chi tiết:</strong> Thông tin chi tiết đơn hàng sẽ được gửi qua email (nếu có)
                            </Typography>
                        </Alert>

                        <Alert severity="success" icon={<LocalShipping />}>
                            <Typography variant="body2">
                                <strong>Giao hàng:</strong> Đơn hàng sẽ được chuẩn bị và giao trong 2-3 ngày làm việc
                            </Typography>
                        </Alert>
                    </Box>
                </CardContent>
            </Card>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                    variant="contained"
                    size="large"
                    startIcon={<Home />}
                    onClick={() => window.location.href = '/'}
                    sx={{
                        bgcolor: '#4CAF50',
                        '&:hover': { bgcolor: '#45a049' },
                        minWidth: 180
                    }}
                >
                    Về trang chủ
                </Button>

                <Button
                    variant="outlined"
                    size="large"
                    startIcon={<Receipt />}
                    onClick={() => window.location.href = '/orders'}
                    sx={{
                        borderColor: '#4CAF50',
                        color: '#4CAF50',
                        '&:hover': { borderColor: '#45a049', bgcolor: 'rgba(76, 175, 80, 0.04)' },
                        minWidth: 180
                    }}
                >
                    Xem đơn hàng
                </Button>

                <Button
                    variant="text"
                    size="large"
                    startIcon={<ShoppingCart />}
                    onClick={() => window.location.href = '/products'}
                    sx={{
                        color: '#4CAF50',
                        '&:hover': { bgcolor: 'rgba(76, 175, 80, 0.04)' },
                        minWidth: 180
                    }}
                >
                    Tiếp tục mua sắm
                </Button>
            </Box>

            {/* Support Info */}
            <Card sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
                <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" gutterBottom>
                        Cần hỗ trợ?
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Đội ngũ chăm sóc khách hàng của chúng tôi luôn sẵn sàng hỗ trợ bạn
                    </Typography>
                    <Typography variant="body2">
                        📞 Hotline: <strong>1900-xxxx</strong> (24/7)<br/>
                        📧 Email: <strong>support@miniPlantHub.com</strong><br/>
                        💬 Live Chat: Góc phải màn hình
                    </Typography>
                </CardContent>
            </Card>

            <style jsx>{`
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                    100% { transform: scale(1); }
                }
            `}</style>
        </Box>
    );
};

export default OrderSuccessStep;
