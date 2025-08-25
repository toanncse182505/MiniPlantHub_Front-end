import React, { useState } from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box,
    IconButton, TextField, Divider, Grid, Chip, Rating, Avatar, Stack,
    CircularProgress, Alert
} from '@mui/material';
import {
    Add, Remove, Close, ShoppingCart, Payment, Favorite, FavoriteBorder,
    LocalOffer, Verified, Schedule, LocalShipping
} from '@mui/icons-material';
import { createOrderFromItems } from '../../../services/orderService';

const ProductDetailDialog = ({ 
    product, 
    open, 
    onClose, 
    selectedQuantity, 
    setSelectedQuantity, 
    addToCart, 
    favorites, 
    toggleFavorite,
    addingToCart = false
}) => {
    const [buyNowLoading, setBuyNowLoading] = useState(false);

    if (!product) return null;

    const handleQuantityChange = (newQuantity) => {
        const clampedQuantity = Math.min(product.stockQuantity || 1, Math.max(1, newQuantity));
        setSelectedQuantity(clampedQuantity);
    };

    const handleAddToCart = async () => {
        await addToCart(product, selectedQuantity);
    };

    // ✅ Handle Buy Now - Tạo Order trực tiếp
    const handleBuyNow = async () => {
        if (buyNowLoading) return;

        try {
            setBuyNowLoading(true);
            
            console.log('Buy Now - Creating order for product:', product.productName || product.name);

            // Chuẩn bị dữ liệu order
            const orderData = {
                items: [{
                    productId: product.productId || product.id,
                    quantity: selectedQuantity
                }],
                shippingAddress: "Địa chỉ mặc định - Khách hàng sẽ cập nhật sau",
                customerNotes: `Mua nhanh ${selectedQuantity} x ${product.productName || product.name} | Tổng tiền: ${(product.price * selectedQuantity).toLocaleString('vi-VN')}đ`
            };

            console.log('Order data:', orderData);

            // ✅ Gọi API tạo đơn hàng
            const result = await createOrderFromItems(orderData);

            console.log('Order result:', result);

            // Đóng dialog
            onClose();

            // Hiển thị thành công với thông tin chi tiết
            const orderInfo = `
✅ ĐẶT HÀNG THÀNH CÔNG!

📦 Sản phẩm: ${product.productName || product.name}
📊 Số lượng: ${selectedQuantity}
💰 Tổng tiền: ${(product.price * selectedQuantity).toLocaleString('vi-VN')}đ
🔢 Mã đơn hàng: ${result.order?.orderNumber || result.orderNumber || 'ORD-' + Date.now()}

📞 Chúng tôi sẽ liên hệ xác nhận đơn hàng trong thời gian sớm nhất!
            `;

            alert(orderInfo);

            // Redirect đến trang order success hoặc orders list
            setTimeout(() => {
                window.location.href = `/orders/${result.order?.id || result.id}`;
            }, 1000);
            
        } catch (error) {
            console.error('Buy now error:', error);
            
            // Hiển thị lỗi chi tiết
            const errorMessage = error.message || 'Không thể đặt hàng';
            
            alert(`❌ ĐẶT HÀNG THẤT BẠI!

🚫 Lỗi: ${errorMessage}

💡 Vui lòng:
- Kiểm tra kết nối mạng
- Đăng nhập tài khoản (nếu cần)
- Thử lại sau

📞 Hoặc liên hệ: 1900-xxxx để được hỗ trợ`);
            
        } finally {
            setBuyNowLoading(false);
        }
    };

    const isOutOfStock = (product.stockQuantity || 0) === 0;
    const isLowStock = (product.stockQuantity || 0) <= 10;

    return (
        <Dialog 
            open={open} 
            onClose={onClose} 
            maxWidth="md" 
            fullWidth
            PaperProps={{
                sx: { borderRadius: 2, maxHeight: '90vh' }
            }}
        >
            {/* Header */}
            <DialogTitle sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                pb: 1
            }}>
                <Typography variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
                    Chi tiết sản phẩm
                </Typography>
                <IconButton onClick={onClose} size="small">
                    <Close />
                </IconButton>
            </DialogTitle>

            <Divider />

            <DialogContent sx={{ p: 3 }}>
                <Grid container spacing={3}>
                    {/* Product Image */}
                    <Grid item xs={12} md={5}>
                        <Box sx={{ position: 'relative' }}>
                            <Avatar
                                src={product.productImage || product.img || '/default-plant.jpg'}
                                alt={product.productName || product.name}
                                variant="rounded"
                                sx={{ 
                                    width: '100%', 
                                    height: 350, 
                                    borderRadius: 2,
                                    border: '1px solid #e0e0e0'
                                }}
                            />
                            
                            {/* Sale Badge */}
                            {product.originalPrice && product.originalPrice > product.price && (
                                <Chip
                                    label={`-${Math.round((1 - product.price / product.originalPrice) * 100)}%`}
                                    color="error"
                                    sx={{
                                        position: 'absolute',
                                        top: 16,
                                        left: 16,
                                        fontWeight: 'bold'
                                    }}
                                />
                            )}

                            {/* Favorite Button */}
                            <IconButton
                                onClick={() => toggleFavorite(product.productId || product.id)}
                                sx={{
                                    position: 'absolute',
                                    top: 16,
                                    right: 16,
                                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                    '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.9)' }
                                }}
                            >
                                {favorites?.has(product.productId || product.id) ? 
                                    <Favorite color="error" /> : 
                                    <FavoriteBorder />
                                }
                            </IconButton>
                        </Box>
                    </Grid>

                    {/* Product Info */}
                    <Grid item xs={12} md={7}>
                        <Box>
                            {/* Product Name */}
                            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                                {product.productName || product.name}
                            </Typography>

                            {/* SKU */}
                            {product.productSKU && (
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                    SKU: {product.productSKU}
                                </Typography>
                            )}

                            {/* Rating */}
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Rating value={product.rating || 0} readOnly precision={0.5} />
                                <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                                    ({product.rating || 0}/5)
                                </Typography>
                                {product.sold && (
                                    <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                                        • Đã bán {product.sold}
                                    </Typography>
                                )}
                            </Box>

                            {/* Price */}
                            <Box sx={{ mb: 3 }}>
                                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#4CAF50', mb: 1 }}>
                                    {product.price?.toLocaleString('vi-VN')}đ
                                </Typography>
                                {product.originalPrice && product.originalPrice > product.price && (
                                    <Typography 
                                        variant="h6" 
                                        sx={{ 
                                            textDecoration: 'line-through', 
                                            color: 'text.secondary',
                                            display: 'inline',
                                            mr: 2
                                        }}
                                    >
                                        {product.originalPrice.toLocaleString('vi-VN')}đ
                                    </Typography>
                                )}
                            </Box>

                            {/* Stock Status */}
                            <Box sx={{ mb: 3 }}>
                                {isOutOfStock ? (
                                    <Alert severity="error">
                                        Sản phẩm đã hết hàng
                                    </Alert>
                                ) : isLowStock ? (
                                    <Alert severity="warning">
                                        Chỉ còn {product.stockQuantity} sản phẩm trong kho
                                    </Alert>
                                ) : (
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Verified sx={{ color: '#4CAF50', mr: 1 }} />
                                        <Typography color="success.main">
                                            Còn {product.stockQuantity} sản phẩm
                                        </Typography>
                                    </Box>
                                )}
                            </Box>

                            {/* Quantity Selector */}
                            {!isOutOfStock && (
                                <Box sx={{ mb: 3 }}>
                                    <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
                                        Số lượng:
                                    </Typography>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <IconButton
                                            onClick={() => handleQuantityChange(selectedQuantity - 1)}
                                            disabled={selectedQuantity <= 1}
                                            sx={{ border: '1px solid #e0e0e0' }}
                                        >
                                            <Remove />
                                        </IconButton>
                                        <TextField
                                            value={selectedQuantity}
                                            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                                            inputProps={{
                                                min: 1,
                                                max: product.stockQuantity,
                                                style: { textAlign: 'center' }
                                            }}
                                            sx={{ width: 80 }}
                                            size="small"
                                        />
                                        <IconButton
                                            onClick={() => handleQuantityChange(selectedQuantity + 1)}
                                            disabled={selectedQuantity >= (product.stockQuantity || 1)}
                                            sx={{ border: '1px solid #e0e0e0' }}
                                        >
                                            <Add />
                                        </IconButton>
                                        <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                                            / {product.stockQuantity} có sẵn
                                        </Typography>
                                    </Box>
                                </Box>
                            )}

                            {/* Product Description */}
                            <Box sx={{ mb: 3 }}>
                                <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Mô tả sản phẩm:
                                </Typography>
                                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                                    {product.description || 'Chưa có mô tả chi tiết cho sản phẩm này.'}
                                </Typography>
                            </Box>

                            {/* Product Features */}
                            <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap', gap: 1 }}>
                                <Chip 
                                    icon={<LocalShipping />} 
                                    label="Giao hàng nhanh" 
                                    variant="outlined" 
                                    size="small" 
                                />
                                <Chip 
                                    icon={<Verified />} 
                                    label="Chất lượng cao" 
                                    variant="outlined" 
                                    size="small" 
                                />
                                <Chip 
                                    icon={<LocalOffer />} 
                                    label="Giá tốt nhất" 
                                    variant="outlined" 
                                    size="small" 
                                />
                                <Chip 
                                    icon={<Schedule />} 
                                    label="Bảo hành 1 năm" 
                                    variant="outlined" 
                                    size="small" 
                                />
                            </Stack>
                        </Box>
                    </Grid>
                </Grid>

                {/* Additional Product Info */}
                <Box sx={{ mt: 4, p: 3, backgroundColor: '#f5f5f5', borderRadius: 2 }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Thông tin bổ sung
                    </Typography>
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">
                                <strong>Danh mục:</strong> {product.category || 'Chưa phân loại'}
                            </Typography>
                        </Grid>
                        <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">
                                <strong>Kích thước:</strong> {product.size || 'Trung bình'}
                            </Typography>
                        </Grid>
                        <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">
                                <strong>Độ khó chăm sóc:</strong> {product.difficulty || 'Dễ'}
                            </Typography>
                        </Grid>
                        <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">
                                <strong>Xuất xứ:</strong> {product.origin || 'Việt Nam'}
                            </Typography>
                        </Grid>
                    </Grid>
                </Box>
            </DialogContent>

            {/* Action Buttons */}
            <DialogActions sx={{ p: 3, gap: 2, flexDirection: 'column' }}>
        {!isOutOfStock && (
            <>
                {/* ✅ Buy Now Button - TOP PRIORITY */}
                <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    startIcon={buyNowLoading ? null : <Payment />}
                    onClick={handleBuyNow}
                    disabled={buyNowLoading || addingToCart}
                    sx={{
                        backgroundColor: '#FF6B35',
                        '&:hover': { backgroundColor: '#E55A2B' },
                        py: 2,
                        fontSize: '1.1rem',
                        fontWeight: 'bold'
                    }}
                >
                    {buyNowLoading ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CircularProgress size={24} color="inherit" />
                            <span>Đang đặt hàng...</span>
                        </Box>
                    ) : (
                        `⚡ MUA NGAY - ${(product.price * selectedQuantity).toLocaleString('vi-VN')}đ`
                    )}
                </Button>

                {/* Secondary Actions Row */}
                <Box sx={{ display: 'flex', gap: 2, width: '100%' }}>
                    {/* Add to Cart Button */}
                    <Button
                        variant="outlined"
                        startIcon={addingToCart ? null : <ShoppingCart />}
                        onClick={() => addToCart(product, selectedQuantity)}
                        disabled={addingToCart || buyNowLoading}
                        sx={{
                            borderColor: '#4CAF50',
                            color: '#4CAF50',
                            flex: 1,
                            py: 1.5,
                            '&:hover': {
                                borderColor: '#45a049',
                                backgroundColor: 'rgba(76, 175, 80, 0.1)'
                            }
                        }}
                    >
                        {addingToCart ? (
                            <CircularProgress size={20} />
                        ) : (
                            'Thêm vào giỏ'
                        )}
                    </Button>

                    {/* Close Button */}
                    <Button
                        variant="text"
                        onClick={onClose}
                        disabled={buyNowLoading || addingToCart}
                        sx={{ 
                            color: '#666',
                            px: 3
                        }}
                    >
                        Đóng
                    </Button>
                </Box>
            </>
        )}

        {/* Out of Stock - Only Close Button */}
        {isOutOfStock && (
            <Button
                variant="outlined"
                onClick={onClose}
                fullWidth
                sx={{ 
                    borderColor: '#ccc', 
                    color: '#666'
                }}
            >
                Đóng
            </Button>
        )}
    </DialogActions>
        </Dialog>
    );
};

export default ProductDetailDialog;
