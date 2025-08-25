import React from 'react';
import { Dialog, DialogContent, Typography, Box, Button } from '@mui/material';
import { CheckCircle } from '@mui/icons-material';

const OrderSuccessDialog = ({ showOrderSuccess, setShowOrderSuccess, createdOrder, navigate }) => (
    <Dialog open={showOrderSuccess} maxWidth="sm" fullWidth>
        <DialogContent sx={{ textAlign: 'center', py: 4 }}>
            <CheckCircle sx={{ fontSize: 80, color: '#4CAF50', mb: 2 }} />
            <Typography variant="h4" sx={{ mb: 1, color: '#4CAF50', fontWeight: 'bold' }}>
                Đặt hàng thành công!
            </Typography>
            <Typography variant="h6" sx={{ mb: 2 }}>
                Mã đơn hàng: #{createdOrder?.id || 'MH' + Date.now().toString().slice(-6)}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Cảm ơn bạn đã tin tưởng Mini Plant Hub. Chúng tôi sẽ liên hệ xác nhận đơn hàng trong thời gian sớm nhất.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                <Button 
                    variant="outlined" 
                    sx={{ borderColor: '#4CAF50', color: '#4CAF50' }}
                    onClick={() => {
                        setShowOrderSuccess(false);
                        navigate('/order');
                    }}
                >
                    Xem đơn hàng
                </Button>
                <Button 
                    variant="contained" 
                    sx={{ backgroundColor: '#4CAF50', '&:hover': { backgroundColor: '#45a049' } }}
                    onClick={() => {
                        setShowOrderSuccess(false);
                        navigate('/products');
                    }}
                >
                    Tiếp tục mua sắm
                </Button>
            </Box>
        </DialogContent>
    </Dialog>
);

export default OrderSuccessDialog; 