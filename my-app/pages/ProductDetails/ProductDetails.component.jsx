import React, { useState, useEffect } from 'react';
import {
    Container, Grid, Card, CardContent, Typography, Button, Box,
    Chip, Rating, Divider, Paper, Avatar, Badge, Tab, Tabs,
    List, ListItem, ListItemText, ListItemIcon, Accordion,
    AccordionSummary, AccordionDetails, IconButton, Dialog,
    DialogTitle, DialogContent, DialogActions, TextField,
    Alert, Breadcrumbs, Link, Fab, Tooltip, Snackbar
} from '@mui/material';
import {
    ShoppingCart, Favorite, FavoriteBorder, Share, Add, Remove,
    LocalShipping, Security, CheckCircle, Star, ExpandMore,
    WaterDrop, WbSunny, Thermostat, Height, Chat, Phone,
    Email, LocationOn, Schedule, Info, ArrowBack, ArrowForward,
    ZoomIn, Reviews, BookmarkBorder, Bookmark, ThumbUp,
    VerifiedUser, LocalOffer, Inventory
} from '@mui/icons-material';

const ProductDetailPage = () => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState(0);
    const [isFavorite, setIsFavorite] = useState(false);
    const [showImageDialog, setShowImageDialog] = useState(false);
    const [showSnackbar, setShowSnackbar] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');

    // Sample product data
    const product = {
        id: 1,
        name: 'Cây Trầu Bà Đế Vương (Monstera Deliciosa)',
        price: 150000,
        originalPrice: 180000,
        discount: 17,
        rating: 4.8,
        reviewCount: 124,
        stock: 25,
        sold: 89,
        category: 'Cây trong nhà',
        size: 'Trung bình (30-40cm)',
        images: [
            'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop',
            'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&h=500&fit=crop',
            'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&h=500&fit=crop',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop'
        ],
        description: 'Cây Trầu Bà Đế Vương là một trong những loại cây cảnh được ưa chuộng nhất hiện nay. Với lá to, có hình thù độc đáo và khả năng thanh lọc không khí tuyệt vời, đây là lựa chọn hoàn hảo cho không gian sống của bạn.',
        features: [
            'Khả năng thanh lọc không khí tuyệt vời',
            'Dễ chăm sóc, thích hợp cho người mới bắt đầu',
            'Lá to, đẹp mắt, tạo điểm nhấn cho không gian',
            'Phát triển nhanh, có thể leo trụ hoặc thả rủ',
            'Chịu được điều kiện ánh sáng yếu'
        ],
        careInstructions: {
            light: 'Ánh sáng gián tiếp, tránh ánh nắng trực tiếp',
            water: 'Tưới khi đất khô khoảng 2-3cm bề mặt',
            humidity: '40-60%, phun sương lá 2-3 lần/tuần',
            temperature: '18-26°C, tránh nhiệt độ dưới 15°C',
            fertilizer: 'Bón phân lỏng 1 tháng/lần vào mùa xuân-hè',
            soil: 'Đất thoát nước tốt, pH 6.0-7.0'
        },
        specifications: {
            'Chiều cao': '30-40cm',
            'Đường kính chậu': '12-15cm',
            'Xuất xứ': 'Việt Nam',
            'Độ tuổi cây': '6-8 tháng',
            'Loại chậu': 'Chậu nhựa có lỗ thoát nước',
            'Đất trồng': 'Hỗn hợp xơ dừa, perlite, than bùn'
        }
    };

    const reviews = [
        {
            id: 1,
            userName: 'Nguyễn Thị Lan',
            rating: 5,
            date: '2024-01-15',
            comment: 'Cây rất đẹp, đóng gói cẩn thận. Sau 2 tuần cây đã ra lá mới. Rất hài lòng!',
            images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&h=200&fit=crop'],
            helpful: 12
        },
        {
            id: 2,
            userName: 'Trần Văn Minh',
            rating: 4,
            date: '2024-01-10',
            comment: 'Cây khỏe, đúng như mô tả. Giao hàng nhanh. Sẽ mua thêm lần sau.',
            helpful: 8
        },
        {
            id: 3,
            userName: 'Lê Thị Hoa',
            rating: 5,
            date: '2024-01-08',
            comment: 'Cây đẹp lắm, mình đã đặt 3 cây và đều rất hài lòng. Shop tư vấn rất nhiệt tình.',
            helpful: 15
        }
    ];

    const relatedProducts = [
        {
            id: 2,
            name: 'Sen Đá Echeveria Hồng',
            price: 80000,
            image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300&h=200&fit=crop',
            rating: 4.6,
            discount: 20
        },
        {
            id: 3,
            name: 'Cây Lưỡi Hổ Vàng Viền',
            price: 120000,
            image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=200&fit=crop',
            rating: 4.7,
            discount: 0
        },
        {
            id: 4,
            name: 'Cây Tầm Ma Xanh',
            price: 95000,
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
            rating: 4.5,
            discount: 15
        },
        {
            id: 5,
            name: 'Chậu Xi Măng Handmade',
            price: 180000,
            image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=200&fit=crop',
            rating: 4.8,
            discount: 0
        }
    ];

    const handleAddToCart = () => {
        setSnackbarMessage(`Đã thêm ${quantity} sản phẩm vào giỏ hàng`);
        setShowSnackbar(true);
    };

    const handleBuyNow = () => {
        setSnackbarMessage('Chuyển đến trang thanh toán...');
        setShowSnackbar(true);
    };

    const handleFavoriteToggle = () => {
        setIsFavorite(!isFavorite);
        setSnackbarMessage(isFavorite ? 'Đã xóa khỏi yêu thích' : 'Đã thêm vào yêu thích');
        setShowSnackbar(true);
    };

    return (
        <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: 3 }}>
            <Container maxWidth="xl">
                {/* Breadcrumbs */}
                <Breadcrumbs sx={{ mb: 3 }}>
                    <Link underline="hover" color="inherit" href="#">
                        Trang chủ
                    </Link>
                    <Link underline="hover" color="inherit" href="#">
                        {product.category}
                    </Link>
                    <Typography color="text.primary">{product.name}</Typography>
                </Breadcrumbs>

                <Grid container spacing={3}>
                    {/* Product Images */}
                    <Grid item xs={12} md={6}>
                        <Paper sx={{ p: 2 }}>
                            <Box sx={{ position: 'relative', mb: 2 }}>
                                <Avatar
                                    src={product.images[selectedImage]}
                                    variant="rounded"
                                    sx={{ width: '100%', height: 400, cursor: 'pointer' }}
                                    onClick={() => setShowImageDialog(true)}
                                />
                                <IconButton
                                    sx={{
                                        position: 'absolute',
                                        top: 10,
                                        right: 10,
                                        bgcolor: 'rgba(255,255,255,0.8)'
                                    }}
                                    onClick={() => setShowImageDialog(true)}
                                >
                                    <ZoomIn />
                                </IconButton>
                                {product.discount > 0 && (
                                    <Chip
                                        label={`-${product.discount}%`}
                                        color="error"
                                        sx={{
                                            position: 'absolute',
                                            top: 10,
                                            left: 10,
                                            fontWeight: 'bold'
                                        }}
                                    />
                                )}
                            </Box>
                            <Grid container spacing={1}>
                                {product.images.map((image, index) => (
                                    <Grid item xs={3} key={index}>
                                        <Avatar
                                            src={image}
                                            variant="rounded"
                                            sx={{
                                                width: '100%',
                                                height: 80,
                                                cursor: 'pointer',
                                                border: selectedImage === index ? '2px solid #4CAF50' : '1px solid #e0e0e0'
                                            }}
                                            onClick={() => setSelectedImage(index)}
                                        />
                                    </Grid>
                                ))}
                            </Grid>
                        </Paper>
                    </Grid>

                    {/* Product Info */}
                    <Grid item xs={12} md={6}>
                        <Paper sx={{ p: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                <Chip label={product.category} color="success" variant="outlined" />
                                <Chip label={`Còn ${product.stock} sản phẩm`} color="info" variant="outlined" />
                                <Chip label={`Đã bán ${product.sold}`} variant="outlined" />
                            </Box>

                            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
                                {product.name}
                            </Typography>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                <Rating value={product.rating} precision={0.1} readOnly />
                                <Typography variant="body2" color="text.secondary">
                                    {product.rating} ({product.reviewCount} đánh giá)
                                </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                                <Typography variant="h3" color="success.main" sx={{ fontWeight: 'bold' }}>
                                    {product.price.toLocaleString('vi-VN')}đ
                                </Typography>
                                {product.originalPrice && (
                                    <Typography
                                        variant="h5"
                                        sx={{ textDecoration: 'line-through', color: 'text.secondary' }}
                                    >
                                        {product.originalPrice.toLocaleString('vi-VN')}đ
                                    </Typography>
                                )}
                            </Box>

                            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                                {product.description}
                            </Typography>

                            <Divider sx={{ mb: 3 }} />

                            {/* Features */}
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                Đặc điểm nổi bật:
                            </Typography>
                            <List dense>
                                {product.features.map((feature, index) => (
                                    <ListItem key={index} sx={{ py: 0.5 }}>
                                        <ListItemIcon sx={{ minWidth: 30 }}>
                                            <CheckCircle sx={{ fontSize: 16, color: '#4CAF50' }} />
                                        </ListItemIcon>
                                        <ListItemText primary={feature} />
                                    </ListItem>
                                ))}
                            </List>

                            <Divider sx={{ mb: 3 }} />

                            {/* Quantity & Add to Cart */}
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                                <Typography variant="body1">Số lượng:</Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #e0e0e0', borderRadius: 1 }}>
                                    <IconButton
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        disabled={quantity <= 1}
                                    >
                                        <Remove />
                                    </IconButton>
                                    <Typography sx={{ mx: 2, minWidth: '30px', textAlign: 'center' }}>
                                        {quantity}
                                    </Typography>
                                    <IconButton
                                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                        disabled={quantity >= product.stock}
                                    >
                                        <Add />
                                    </IconButton>
                                </Box>
                                <Typography variant="body2" color="text.secondary">
                                    ({product.stock} sản phẩm có sẵn)
                                </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    startIcon={<ShoppingCart />}
                                    onClick={handleAddToCart}
                                    sx={{
                                        flex: 1,
                                        borderColor: '#4CAF50',
                                        color: '#4CAF50',
                                        '&:hover': { borderColor: '#45a049', bgcolor: 'rgba(76, 175, 80, 0.1)' }
                                    }}
                                >
                                    Thêm vào giỏ
                                </Button>
                                <Button
                                    variant="contained"
                                    size="large"
                                    onClick={handleBuyNow}
                                    sx={{
                                        flex: 1,
                                        backgroundColor: '#4CAF50',
                                        '&:hover': { backgroundColor: '#45a049' }
                                    }}
                                >
                                    Mua ngay
                                </Button>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                                <IconButton
                                    onClick={handleFavoriteToggle}
                                    sx={{ color: isFavorite ? '#e91e63' : 'text.secondary' }}
                                >
                                    {isFavorite ? <Favorite /> : <FavoriteBorder />}
                                </IconButton>
                                <IconButton sx={{ color: 'text.secondary' }}>
                                    <Share />
                                </IconButton>
                            </Box>

                            {/* Shipping & Security */}
                            <Paper sx={{ p: 2, bgcolor: '#f8f9fa' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                    <LocalShipping sx={{ color: '#4CAF50' }} />
                                    <Typography variant="body2">
                                        Miễn phí vận chuyển cho đơn hàng từ 200.000đ
                                    </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                    <Security sx={{ color: '#4CAF50' }} />
                                    <Typography variant="body2">
                                        Bảo hành cây 30 ngày
                                    </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <VerifiedUser sx={{ color: '#4CAF50' }} />
                                    <Typography variant="body2">
                                        Cam kết cây khỏe, đúng mô tả
                                    </Typography>
                                </Box>
                            </Paper>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Product Details Tabs */}
                <Paper sx={{ mt: 3 }}>
                    <Tabs
                        value={activeTab}
                        onChange={(e, newValue) => setActiveTab(newValue)}
                        sx={{
                            borderBottom: '1px solid #e0e0e0',
                            '& .MuiTab-root.Mui-selected': { color: '#4CAF50' },
                            '& .MuiTabs-indicator': { backgroundColor: '#4CAF50' }
                        }}
                    >
                        <Tab label="Hướng dẫn chăm sóc" />
                        <Tab label="Thông số kỹ thuật" />
                        <Tab label={`Đánh giá (${reviews.length})`} />
                    </Tabs>

                    <Box sx={{ p: 3 }}>
                        {/* Care Instructions */}
                        {activeTab === 0 && (
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                        <WbSunny sx={{ color: '#FF9800' }} />
                                        <Box>
                                            <Typography variant="h6">Ánh sáng</Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {product.careInstructions.light}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                        <WaterDrop sx={{ color: '#2196F3' }} />
                                        <Box>
                                            <Typography variant="h6">Tưới nước</Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {product.careInstructions.water}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                        <Thermostat sx={{ color: '#F44336' }} />
                                        <Box>
                                            <Typography variant="h6">Nhiệt độ</Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {product.careInstructions.temperature}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                        <WaterDrop sx={{ color: '#00BCD4' }} />
                                        <Box>
                                            <Typography variant="h6">Độ ẩm</Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {product.careInstructions.humidity}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                        <LocalOffer sx={{ color: '#4CAF50' }} />
                                        <Box>
                                            <Typography variant="h6">Bón phân</Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {product.careInstructions.fertilizer}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                        <Inventory sx={{ color: '#795548' }} />
                                        <Box>
                                            <Typography variant="h6">Đất trồng</Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {product.careInstructions.soil}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                            </Grid>
                        )}

                        {/* Specifications */}
                        {activeTab === 1 && (
                            <Grid container spacing={2}>
                                {Object.entries(product.specifications).map(([key, value]) => (
                                    <Grid item xs={12} sm={6} key={key}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid #f0f0f0' }}>
                                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                                {key}:
                                            </Typography>
                                            <Typography variant="body1" color="text.secondary">
                                                {value}
                                            </Typography>
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>
                        )}

                        {/* Reviews */}
                        {activeTab === 2 && (
                            <Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                                    <Box sx={{ textAlign: 'center' }}>
                                        <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                            {product.rating}
                                        </Typography>
                                        <Rating value={product.rating} precision={0.1} readOnly />
                                        <Typography variant="body2" color="text.secondary">
                                            {product.reviewCount} đánh giá
                                        </Typography>
                                    </Box>
                                    <Button variant="outlined" sx={{ borderColor: '#4CAF50', color: '#4CAF50' }}>
                                        Viết đánh giá
                                    </Button>
                                </Box>

                                <Divider sx={{ mb: 3 }} />

                                {reviews.map((review) => (
                                    <Box key={review.id} sx={{ mb: 3, pb: 3, borderBottom: '1px solid #f0f0f0' }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                                            <Avatar sx={{ bgcolor: '#4CAF50' }}>
                                                {review.userName.charAt(0)}
                                            </Avatar>
                                            <Box>
                                                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                                    {review.userName}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {review.date}
                                                </Typography>
                                            </Box>
                                        </Box>
                                        <Rating value={review.rating} readOnly size="small" sx={{ mb: 1 }} />
                                        <Typography variant="body1" sx={{ mb: 2 }}>
                                            {review.comment}
                                        </Typography>
                                        {review.images && (
                                            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                                                {review.images.map((img, index) => (
                                                    <Avatar
                                                        key={index}
                                                        src={img}
                                                        variant="rounded"
                                                        sx={{ width: 60, height: 60 }}
                                                    />
                                                ))}
                                            </Box>
                                        )}
                                        <Button
                                            size="small"
                                            startIcon={<ThumbUp />}
                                            sx={{ color: 'text.secondary' }}
                                        >
                                            Hữu ích ({review.helpful})
                                        </Button>
                                    </Box>
                                ))}
                            </Box>
                        )}
                    </Box>
                </Paper>

                {/* Related Products */}
                <Box sx={{ mt: 4 }}>
                    <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', color: '#2E7D32' }}>
                        Sản phẩm liên quan
                    </Typography>
                    <Grid container spacing={3}>
                        {relatedProducts.map((item) => (
                            <Grid item xs={12} sm={6} md={3} key={item.id}>
                                <Card sx={{ '&:hover': { boxShadow: 6 }, cursor: 'pointer' }}>
                                    <Box sx={{ position: 'relative' }}>
                                        <Avatar
                                            src={item.image}
                                            variant="rounded"
                                            sx={{ width: '100%', height: 200 }}
                                        />
                                        {item.discount > 0 && (
                                            <Chip
                                                label={`-${item.discount}%`}
                                                color="error"
                                                size="small"
                                                sx={{
                                                    position: 'absolute',
                                                    top: 8,
                                                    left: 8,
                                                    fontWeight: 'bold'
                                                }}
                                            />
                                        )}
                                    </Box>
                                    <CardContent>
                                        <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                                            {item.name}
                                        </Typography>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                            <Rating value={item.rating} size="small" readOnly />
                                            <Typography variant="body2" color="text.secondary">
                                                ({item.rating})
                                            </Typography>
                                        </Box>
                                        <Typography variant="h6" color="success.main" sx={{ fontWeight: 'bold' }}>
                                            {item.price.toLocaleString('vi-VN')}đ
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* Image Zoom Dialog */}
                <Dialog
                    open={showImageDialog}
                    onClose={() => setShowImageDialog(false)}
                    maxWidth="md"
                    fullWidth
                >
                    <DialogContent sx={{ p: 0 }}>
                        <Avatar
                            src={product.images[selectedImage]}
                            variant="rounded"
                            sx={{ width: '100%', height: 500 }}
                        />
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setShowImageDialog(false)}>Đóng</Button>
                    </DialogActions>
                </Dialog>

                {/* Snackbar */}
                <Snackbar
                    open={showSnackbar}
                    autoHideDuration={3000}
                    onClose={() => setShowSnackbar(false)}
                    message={snackbarMessage}
                />

                {/* Chat FAB */}
                <Fab
                    color="success"
                    sx={{
                        position: 'fixed',
                        bottom: 24,
                        right: 24,
                        '&:hover': {
                            transform: 'scale(1.1)',
                            boxShadow: 6
                        },
                        transition: 'all 0.3s ease'
                    }}
                >
                    <Chat />
                </Fab>
            </Container>
        </Box>
    );
};

export default ProductDetailPage;