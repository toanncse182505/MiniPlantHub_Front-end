import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Drawer, Box, Typography, IconButton, List, ListItem, ListItemAvatar, ListItemText,
    ListItemSecondaryAction, Button, Stack, Divider, Avatar, Chip, TextField
} from '@mui/material';
import { Close, Delete, Add, Remove, ShoppingCart, Visibility } from '@mui/icons-material';

const CartDrawer = ({ open, onClose, cart, cartTotal, removeFromCart, updateCartQuantity }) => {
    const navigate = useNavigate();

    const handleQuantityChange = (productId, newQuantity) => {
        if (newQuantity >= 1) {
            updateCartQuantity(productId, newQuantity);
        }
    };

    const handleQuantityInputChange = (productId, e) => {
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value >= 1) {
            updateCartQuantity(productId, value);
        }
    };

    const handleViewMore = () => {
        onClose(); // Đóng drawer
        navigate('/add-to-cart'); // Chuyển đến trang AddToCart
    };

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            sx={{ '& .MuiDrawer-paper': { width: 400, p: 3 } }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                    Giỏ hàng ({cart.length} sản phẩm)
                </Typography>
                <IconButton onClick={onClose}>
                    <Close />
                </IconButton>
            </Box>

            {cart.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <ShoppingCart sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                        Giỏ hàng trống
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Hãy thêm sản phẩm vào giỏ hàng để bắt đầu mua sắm
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={onClose}
                        sx={{
                            bgcolor: '#4CAF50',
                            '&:hover': { bgcolor: '#45a049' }
                        }}
                    >
                        Tiếp tục mua sắm
                    </Button>
                </Box>
            ) : (
                <>
                    <List sx={{ flexGrow: 1, overflow: 'auto' }}>
                        {cart.map((item) => (
                            <ListItem
                                key={item.id}
                                sx={{
                                    border: '1px solid #eee',
                                    borderRadius: 2,
                                    mb: 2,
                                    flexDirection: 'column',
                                    alignItems: 'stretch'
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
                                    <ListItemAvatar>
                                        <Avatar
                                            src={item.img}
                                            variant="rounded"
                                            sx={{ width: 60, height: 60 }}
                                        />
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={
                                            <Typography variant="subtitle1" fontWeight="bold">
                                                {item.name}
                                            </Typography>
                                        }
                                        secondary={
                                            <Box>
                                                <Typography variant="body2" color="success.main" fontWeight="bold">
                                                    {item.price.toLocaleString('vi-VN')}đ
                                                </Typography>
                                                <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
                                                    <Chip 
                                                        label={item.category || 'Cây cảnh'} 
                                                        size="small" 
                                                        color="success" 
                                                        variant="outlined"
                                                        sx={{ fontSize: '0.7rem' }}
                                                    />
                                                    <Chip 
                                                        label={item.size || 'Trung bình'} 
                                                        size="small"
                                                        sx={{ fontSize: '0.7rem' }}
                                                    />
                                                </Box>
                                                {item.stock <= 10 && (
                                                    <Chip
                                                        label={`Còn ${item.stock} sản phẩm`}
                                                        color="warning"
                                                        size="small"
                                                        sx={{ mt: 0.5, fontSize: '0.7rem' }}
                                                    />
                                                )}
                                            </Box>
                                        }
                                        sx={{ flexGrow: 1, mr: 2 }}
                                    />
                                    <ListItemSecondaryAction>
                                        <IconButton
                                            edge="end"
                                            onClick={() => removeFromCart(item.id)}
                                            sx={{ color: 'error.main' }}
                                        >
                                            <Delete />
                                        </IconButton>
                                    </ListItemSecondaryAction>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <IconButton
                                            size="small"
                                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                            sx={{ border: '1px solid #ddd' }}
                                        >
                                            <Remove fontSize="small" />
                                        </IconButton>
                                        <TextField
                                            value={item.quantity}
                                            onChange={(e) => handleQuantityInputChange(item.id, e)}
                                            type="number"
                                            size="small"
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
                                            sx={{ border: '1px solid #ddd' }}
                                        >
                                            <Add fontSize="small" />
                                        </IconButton>
                                    </Stack>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                        {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                    </Typography>
                                </Box>
                            </ListItem>
                        ))}
                    </List>

                    <Divider sx={{ my: 2 }} />

                    {/* Tổng tiền và nút thanh toán */}
                    <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                            <Typography variant="h6" fontWeight="bold">
                                Tổng tiền:
                            </Typography>
                            <Typography variant="h6" fontWeight="bold" color="success.main">
                                {cartTotal.toLocaleString('vi-VN')}đ
                            </Typography>
                        </Box>

                        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                            <Button
                                variant="outlined"
                                fullWidth
                                onClick={onClose}
                                sx={{
                                    borderColor: '#4CAF50',
                                    color: '#4CAF50'
                                }}
                            >
                                Tiếp tục mua sắm
                            </Button>
                            <Button
                                variant="contained"
                                fullWidth
                                startIcon={<Visibility />}
                                onClick={handleViewMore}
                                sx={{
                                    bgcolor: '#4CAF50',
                                    '&:hover': { bgcolor: '#45a049' }
                                }}
                            >
                                Xem thêm
                            </Button>
                        </Stack>

                        <Button
                            variant="contained"
                            fullWidth
                            size="large"
                            onClick={handleViewMore}
                            sx={{
                                bgcolor: '#2E7D32',
                                '&:hover': { bgcolor: '#1B5E20' },
                                py: 1.5
                            }}
                        >
                            Thanh toán ngay
                        </Button>
                    </Box>
                </>
            )}
        </Drawer>
    );
};

export default CartDrawer; 