import React, { useState } from 'react';
import { 
    Card, CardContent, CardMedia, CardActions, 
    Typography, Button, Box, IconButton, CircularProgress, Chip 
} from '@mui/material';
import { ShoppingCart, Favorite, FavoriteBorder, Visibility, Payment } from '@mui/icons-material';

// ✅ Import Order Service
import { createOrderFromItems } from '../../../services/orderService';

const ProductCard = ({ 
    product, 
    addToCart, 
    addingToCart = false,
    favorites, 
    toggleFavorite, 
    openDetail
}) => {
    const [buyNowLoading, setBuyNowLoading] = useState(false);

    const isOutOfStock = (product.stockQuantity || product.stock || 0) === 0;
    const isLowStock = (product.stockQuantity || product.stock || 0) <= 10;
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;

    // ✅ Handle Buy Now - Trực tiếp tạo Order
    const handleBuyNow = async () => {
        if (buyNowLoading) return;

        try {
            setBuyNowLoading(true);

            // Chuẩn bị dữ liệu order
            const orderData = {
                items: [{
                    productId: product.id,
                    quantity: 1
                }],
                shippingAddress: "Địa chỉ mặc định - Sẽ cập nhật sau", // Có thể lấy từ user profile
                customerNotes: `Mua nhanh sản phẩm: ${product.name}`
            };

            console.log('Creating order directly:', orderData);

            // ✅ Gọi API tạo đơn hàng trực tiếp
            const result = await createOrderFromItems(orderData);

            console.log('Order created successfully:', result);

            // Hiển thị thành công
            alert(`✅ Đặt hàng thành công!\nMã đơn hàng: ${result.order?.orderNumber || result.orderNumber || 'ORD-' + Date.now()}\nTổng tiền: ${(product.price * 1).toLocaleString('vi-VN')}đ`);

            // Redirect đến trang order success hoặc order history
            window.location.href = `/order/${result.order?.id || result.id}`;

        } catch (error) {
            console.error('Buy now error:', error);
            
            // Hiển thị lỗi chi tiết
            const errorMessage = error.message || 'Không thể đặt hàng';
            alert(`❌ Đặt hàng thất bại!\nLỗi: ${errorMessage}`);
        } finally {
            setBuyNowLoading(false);
        }
    };

    return (
        <Card sx={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column',
            position: 'relative',
            '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 4,
                transition: 'all 0.3s ease'
            }
        }}>
            {/* Sale Badge */}
            {hasDiscount && (
                <Chip
                    label={`-${Math.round((1 - product.price / product.originalPrice) * 100)}%`}
                    color="error"
                    size="small"
                    sx={{
                        position: 'absolute',
                        top: 8,
                        left: 8,
                        zIndex: 1,
                        fontWeight: 'bold'
                    }}
                />
            )}

            {/* Favorite Button */}
            <IconButton
                onClick={() => toggleFavorite(product.id)}
                sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    zIndex: 1,
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.9)' }
                }}
                size="small"
            >
                {favorites?.has(product.id) ? 
                    <Favorite color="error" /> : 
                    <FavoriteBorder />
                }
            </IconButton>

            {/* Product Image */}
            <CardMedia
                component="img"
                height="200"
                image={product.img || product.productImage || '/default-plant.jpg'}
                alt={product.name || product.productName}
                sx={{ 
                    cursor: 'pointer',
                    objectFit: 'cover'
                }}
                onClick={() => openDetail(product)}
            />

            <CardContent sx={{ flexGrow: 1, p: 2 }}>
                {/* Product Name */}
                <Typography 
                    variant="h6" 
                    component="h2" 
                    gutterBottom 
                    sx={{ 
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        '&:hover': { color: '#4CAF50' }
                    }}
                    onClick={() => openDetail(product)}
                >
                    {product.name || product.productName}
                </Typography>

                {/* Product Description */}
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {product.description?.substring(0, 100)}
                    {product.description?.length > 100 && '...'}
                </Typography>

                {/* Price */}
                <Box sx={{ mb: 2 }}>
                    <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                        {product.price?.toLocaleString('vi-VN')}đ
                    </Typography>
                    {hasDiscount && (
                        <Typography 
                            variant="body2" 
                            sx={{ 
                                textDecoration: 'line-through', 
                                color: 'text.secondary',
                                display: 'inline',
                                ml: 1
                            }}
                        >
                            {product.originalPrice.toLocaleString('vi-VN')}đ
                        </Typography>
                    )}
                </Box>

                {/* Stock Status */}
                {isOutOfStock ? (
                    <Typography variant="body2" color="error" sx={{ fontWeight: 'bold' }}>
                        Hết hàng
                    </Typography>
                ) : isLowStock ? (
                    <Typography variant="body2" color="warning.main" sx={{ fontWeight: 'bold' }}>
                        Chỉ còn {product.stockQuantity || product.stock} sản phẩm
                    </Typography>
                ) : (
                    <Typography variant="body2" color="success.main">
                        Còn {product.stockQuantity || product.stock} sản phẩm
                    </Typography>
                )}
            </CardContent>

            <CardActions sx={{ flexDirection: 'column', gap: 1, px: 2, pb: 2 }}>
                {/* ✅ Buy Now Button - Tạo Order trực tiếp */}
                {!isOutOfStock && (
                    <Button
                        variant="contained"
                        fullWidth
                        startIcon={buyNowLoading ? null : <Payment />}
                        onClick={handleBuyNow}
                        disabled={buyNowLoading || addingToCart}
                        sx={{
                            backgroundColor: '#FF6B35',
                            '&:hover': { backgroundColor: '#E55A2B' },
                            fontWeight: 'bold',
                            py: 1.2,
                            fontSize: '0.95rem'
                        }}
                    >
                        {buyNowLoading ? (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <CircularProgress size={18} color="inherit" />
                                <span>Đang đặt hàng...</span>
                            </Box>
                        ) : (
                            '⚡ MUA NGAY'
                        )}
                    </Button>
                )}

                {/* Action Buttons Row */}
                <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
                    {/* Add to Cart Button */}
                    <Button
                        variant="outlined"
                        startIcon={addingToCart ? null : <ShoppingCart />}
                        onClick={() => addToCart(product, 1)}
                        disabled={addingToCart || isOutOfStock || buyNowLoading}
                        sx={{
                            borderColor: '#4CAF50',
                            color: '#4CAF50',
                            flex: 1,
                            '&:hover': {
                                borderColor: '#45a049',
                                backgroundColor: 'rgba(76, 175, 80, 0.1)'
                            }
                        }}
                    >
                        {addingToCart ? (
                            <CircularProgress size={16} />
                        ) : isOutOfStock ? (
                            'Hết hàng'
                        ) : (
                            'Thêm giỏ'
                        )}
                    </Button>

                    {/* View Details Button */}
                    <Button
                        variant="text"
                        startIcon={<Visibility />}
                        onClick={() => openDetail(product)}
                        disabled={buyNowLoading}
                        sx={{
                            color: '#4CAF50',
                            minWidth: 'auto',
                            px: 2
                        }}
                    >
                        Chi tiết
                    </Button>
                </Box>
            </CardActions>
        </Card>
    );
};

export default ProductCard;
