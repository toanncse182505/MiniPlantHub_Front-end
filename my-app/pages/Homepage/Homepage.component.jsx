import React, { useState } from 'react';
import {
    AppBar, Toolbar, Typography, Button, Container, Grid, Card, CardMedia, CardContent,
    CardActions, Box, TextField, InputAdornment, IconButton, Chip, Badge, Paper,
    Avatar, Rating, Divider, Stack, Fab, Dialog
} from '@mui/material';
import {
    Search, ShoppingCart, Person, Favorite, Menu, LocalOffer, Chat, Home, WaterDrop, Park, Build, ShoppingBag, Spa, Visibility
} from '@mui/icons-material';
import {useNavigate} from "react-router-dom";
import ProductDetailDialog from '../Products/components/ProductDetailDialog';

const HomePage = ({ addToCart }) => {
    const [cart, setCart] = useState(0);
    const [search, setSearch] = useState('');
    const [detailProduct, setDetailProduct] = useState(null);
    const [selectedQuantity, setSelectedQuantity] = useState(1);
    const [favorites, setFavorites] = useState(new Set());
    const navigate = useNavigate();

    const categories = [
        { id: 1, name: 'Cây Trong Nhà', icon: <Home />, color: '#4CAF50' },
        // { id: 2, name: 'Cây Ngoài Trời', icon: <Park />, color: '#8BC34A' },
        // { id: 3, name: 'Sen Đá', icon: <Spa />, color: '#FF9800' },
        // { id: 4, name: 'Cây Thủy Sinh', icon: <WaterDrop />, color: '#2196F3' },
        { id: 5, name: 'DIY & Phụ Kiện', icon: <Build />, color: '#9C27B0' }
    ];

    const products = [
        { id: 1, name: 'Xương rồng tai thỏ nhỏ', price: 150000, img: 'https://sudospaces.com/thichtrongcay/2020/12/screen-shot-2020-12-14-at-5-16-40-pm.png', rating: 4.8, sold: 120, stock: 25, description: 'Cây trầu bà đế vương là loại cây cảnh phổ biến, dễ chăm sóc và có khả năng thanh lọc không khí tốt. Cây thích hợp trồng trong nhà, văn phòng.' },
        { id: 2, name: 'Sen Đá Echeveria Hồng', price: 80000, img: 'https://anbaogarden.com/wp-content/uploads/2023/02/Echeveria-Hercules.jpg', rating: 4.9, sold: 89, stock: 45, description: 'Sen đá Echeveria với màu hồng đẹp mắt, thích hợp cho người mới bắt đầu. Cây ưa nắng, chịu hạn tốt và không cần tưới nhiều.' },
        { id: 3, name: 'Chậu Gốm Vintage', price: 120000, img: 'https://chaudatnung.com/wp-content/uploads/2025/01/chau-dat-nung-xuong-moi-1-300x300.jpg', rating: 4.7, sold: 67, stock: 12, description: 'Chậu gốm handmade với thiết kế vintage độc đáo, phù hợp với nhiều loại cây cảnh khác nhau.' },
        { id: 4, name: 'Cây Lưỡi Hổ', price: 250000, img: 'https://mowgarden.com/wp-content/uploads/2021/11/cay-luoi-ho-thai-vang-mini.jpg', rating: 4.6, sold: 95, stock: 8, description: 'Cây lưỡi hổ vàng với lá có viền vàng đẹp mắt, có khả năng thanh lọc không khí và hấp thụ các chất độc hại.' },
        { id: 5, name: 'Bộ Dụng Cụ Chăm Sóc', price: 300000, img: 'https://sieuthiphanbon.vn/uploads/bo-dung-cu-cham-soc-cay-bonsai.jpg', rating: 4.8, sold: 156, stock: 34, description: 'Bộ dụng cụ chăm sóc cây cảnh chuyên nghiệp, bao gồm kéo cắt, bình tưới, xẻng nhỏ và găng tay.' },
        { id: 6, name: 'Phân Bón Hữu Cơ Premium', price: 45000, img: 'https://down-vn.img.susercontent.com/file/76248ed721a6d3f5ccd95938c60f17f5', rating: 4.5, sold: 234, stock: 67, description: 'Phân bón hữu cơ cao cấp, cung cấp đầy đủ dinh dưỡng cho cây trồng, an toàn cho người và vật nuôi.' }
    ];

    const promos = [
        { title: 'Giảm 30% Cây Cảnh', desc: 'Tất cả cây trong nhà', code: 'INDOOR30' },
        { title: 'Mua 2 Tặng 1', desc: 'Áp dụng cho sen đá', code: 'SUCCULENT21' },
        { title: 'Miễn Phí Ship', desc: 'Đơn hàng từ 500k', code: 'FREESHIP' }
    ];

    const addToCartFromDetail = () => {
        if (detailProduct) {
            addToCart(detailProduct, selectedQuantity);
            closeDetail();
        }
    };
    const toggleFavorite = (productId) => {
        const newFavorites = new Set(favorites);
        if (newFavorites.has(productId)) {
            newFavorites.delete(productId);
        } else {
            newFavorites.add(productId);
        }
        setFavorites(newFavorites);
    };

    // Mở dialog chi tiết
    const openDetail = (product) => {
        setDetailProduct(product);
        setSelectedQuantity(1);
    };
    const closeDetail = () => {
        setDetailProduct(null);
        setSelectedQuantity(1);
    };

    return (
        <Box sx={{ flexGrow: 1, width: '100%', overflowX: 'hidden' }}>
            {/* Hero Section */}
            <Box sx={{
                backgroundImage: 'linear-gradient(rgba(46,125,50,0.7), rgba(46,125,50,0.7)), url(https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&h=600&fit=crop)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: 'white',
                py: { xs: 6, md: 10 },
                textAlign: 'center',
                minHeight: '500px',
                display: 'flex',
                alignItems: 'center'
            }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" gutterBottom fontWeight="bold" sx={{ fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
                        Không Gian Xanh, Cuộc Sống Tươi
                    </Typography>
                    <Typography variant="h5" sx={{ mb: 5, fontSize: { xs: '1.2rem', md: '1.5rem' } }}>
                        Cây cảnh đẹp • DIY sáng tạo • Phụ kiện chất lượng
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                        <TextField
                            variant="outlined"
                            placeholder="Tìm cây cảnh, phụ kiện..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    navigate(`/products?search=${encodeURIComponent(search)}`);
                                }
                            }}
                            sx={{
                                bgcolor: 'white',
                                borderRadius: 3,
                                width: { xs: '100%', sm: '500px', md: '600px' },
                                '& .MuiOutlinedInput-root': {
                                    fontSize: '1.1rem',
                                    height: '56px'
                                }
                            }}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton size="large" onClick={() => navigate(`/products?search=${encodeURIComponent(search)}`)}>
                                            <Search />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />
                    </Box>
                </Container>
            </Box>

            <Container maxWidth="xl" sx={{ py: 6 }}>
                {/* Categories */}
                {/* <Typography variant="h4" gutterBottom textAlign="center" fontWeight="bold" sx={{ mb: 4, fontSize: '2.5rem' }}>
                    Danh Mục Sản Phẩm
                </Typography>
                <Grid container spacing={3} sx={{ mb: 8 }} justifyContent="center">
                    {categories.map(cat => (
                        <Grid item xs={6} sm={4} md={2.4} lg={2} key={cat.id}>
                            <Paper
                                sx={{
                                    p: 3,
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    height: '140px',
                                    width: '145px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        boxShadow: 6,
                                        bgcolor: 'rgba(76, 175, 80, 0.05)'
                                    },
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <Avatar sx={{
                                    bgcolor: cat.color,
                                    width: 60,
                                    height: 60,
                                    mb: 2,
                                    '& .MuiSvgIcon-root': { fontSize: '2rem' }
                                }}>
                                    {cat.icon}
                                </Avatar>
                                <Typography variant="body1" fontWeight="600" sx={{ fontSize: '1rem' }}>
                                    {cat.name}
                                </Typography>
                            </Paper>
                        </Grid>
                    ))}
                </Grid> */}

                {/* Promotions */}
                <Box
                    sx={{
                        mb: 8,
                }}
                >
                    <Typography
                        variant="h4"
                        gutterBottom
                        textAlign="center"
                        fontWeight="bold"
                        sx={{
                            mb: 4,
                            fontSize: '2.5rem',
                            // display: 'flex',
                            // justifyContent: 'center',     // 👉 căn giữa ngang
                            // alignItems: 'center',         // 👉 căn giữa dọc nếu cần
                        }}>
                        {/* 🎉 Khuyến Mãi Hôm Nay */}
                        Khuyến Mãi Hôm Nay
                    </Typography>

                    {/*<Typography variant="h4" gutterBottom textAlign="center" fontWeight="bold" sx={{ mb: 4, fontSize: '2.5rem' }}>*/}
                    {/*    Danh Mục Sản Phẩm*/}
                    {/*</Typography>*/}
                    <Grid
                        container
                        spacing={4}
                        justifyContent="center" // 👉 Căn giữa các item
                        wrap="wrap"
                    >
                        {promos.map((p, i) => (
                            <Grid item key={i}>
                                <Card sx={{
                                    bgcolor: '#E8F5E8',
                                    border: '2px dashed #4CAF50',
                                    height: '160px',
                                    width: '320px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: 4,
                                        bgcolor: '#E0F2E0'
                                    },
                                    transition: 'all 0.3s ease'
                                }}>
                                    <CardContent sx={{ width: '100%' }}>
                                        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                                            <LocalOffer color="success" sx={{ fontSize: '2rem' }} />
                                            <Typography variant="h5" fontWeight="bold">{p.title}</Typography>
                                        </Stack>
                                        <Typography color="text.secondary" sx={{ mb: 2, fontSize: '1.1rem' }}>
                                            {p.desc}
                                        </Typography>
                                        <Chip label={`Mã: ${p.code}`} color="success" sx={{ fontSize: '1rem', height: '32px' }} />
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* Featured Products */}
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography
                        variant="h4"
                        gutterBottom
                        fontWeight="bold"
                        sx={{ fontSize: '2.5rem' }}
                    >
                        {/* 🔥 Sản Phẩm Nổi Bật */}
                        Sản Phẩm Nổi Bật
                    </Typography>
                </Box>

                {/* Grid sản phẩm nổi bật luôn căn giữa */}
                <Grid container spacing={2} justifyContent="center">
                    {products.map(p => (
                        <Grid item xs={12} sm={6} md={4} key={p.id}>
                            <Card
                                sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    height: '100%',
                                    borderRadius: 3,
                                    '&:hover': {
                                        transform: 'translateY(-12px)',
                                        boxShadow: 8,
                                        '& .MuiCardMedia-root': {
                                            transform: 'scale(1.05)',
                                        },
                                    },
                                    transition: 'all 0.3s ease',
                                }}
                            >
                                <Box sx={{ overflow: 'hidden', borderRadius: '12px 12px 0 0' }}>
                                    <CardMedia
                                        component="img"
                                        height="240"
                                        image={p.img}
                                        alt={p.name}
                                        sx={{
                                            transition: 'transform 0.3s ease',
                                            objectFit: 'cover',
                                        }}
                                    />
                                </Box>
                                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                                    <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                        sx={{ mb: 2, fontSize: '1.2rem' }}
                                    >
                                        {p.name}
                                    </Typography>
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={1}
                                        sx={{ mb: 2 }}
                                    >
                                        <Rating value={p.rating} precision={0.1} size="small" readOnly />
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ fontSize: '0.9rem' }}
                                        >
                                            ({p.sold} đã bán)
                                        </Typography>
                                    </Stack>
                                    <Typography
                                        variant="h5"
                                        color="success.main"
                                        fontWeight="bold"
                                        sx={{ fontSize: '1.4rem' }}
                                    >
                                        {p.price.toLocaleString('vi-VN')}đ
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ p: 3, pt: 0, display: 'flex', gap: 2 }}>
                                    <Button
                                        variant="outlined"
                                        fullWidth
                                        startIcon={<Visibility />}
                                        onClick={() => openDetail(p)}
                                        sx={{
                                            borderColor: '#4CAF50',
                                            color: '#4CAF50',
                                            height: 60,
                                            fontSize: '0.8rem',
                                            // fontWeight: 'bold',
                                            py: 0,
                                            '&:hover': {
                                                borderColor: '#45a049',
                                                bgcolor: 'rgba(76, 175, 80, 0.04)'
                                            }
                                        }}
                                    >
                                        Xem chi tiết
                                    </Button>
                                    <Button
                                        variant="contained"
                                        fullWidth
                                        startIcon={<ShoppingBag />}
                                        onClick={() => addToCart(p)}
                                        disabled={p.stock === 0}
                                        sx={{
                                            bgcolor: '#4CAF50',
                                            height: 60,
                                            fontSize: '0.8rem',
                                            // fontWeight: 'bold',
                                            py: 0,
                                            '&:hover': { bgcolor: '#45a049' },
                                            '&:disabled': { bgcolor: '#ccc' }
                                        }}
                                    >
                                        {p.stock === 0 ? 'Hết hàng' : 'Thêm Vào Giỏ'}
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* Button Xem thêm */}
                <Box sx={{ textAlign: 'center', mt: 6 }}>
                    <Button
                        variant="outlined"
                        size="large"
                        sx={{
                            borderColor: '#4CAF50',
                            color: '#4CAF50',
                            px: 4,
                            py: 1.5,
                            fontWeight: 'bold',
                            '&:hover': {
                                backgroundColor: 'rgba(76,175,80,0.1)',
                                borderColor: '#45a049',
                                color: '#45a049',
                            },
                            transition: 'all 0.3s ease',
                        }}
                        onClick={() => navigate('/products')}
                    >
                        Xem thêm sản phẩm
                    </Button>
                </Box>

                {/* Benefits */}
                <Box
                    sx={{
                        mt: 10,
                        mb: 6,
                        display: 'flex',
                        justifyContent: 'center',     // 👉 căn giữa ngang
                        alignItems: 'center',         // 👉 căn giữa dọc nếu cần
                    }}
                >
                    <Grid container spacing={6}>
                        {[
                            { title: 'Miễn Phí Vận Chuyển', desc: 'Đơn hàng từ 500.000đ', icon: '🚚' },
                            { title: 'Tư Vấn Chuyên Nghiệp', desc: 'Hỗ trợ 24/7', icon: '💬' },
                            { title: 'Đổi Trả Dễ Dàng', desc: 'Trong vòng 7 ngày', icon: '🔄' },
                            { title: 'Cây Khỏe Đảm Bảo', desc: 'Chất lượng cao', icon: '🌿' }
                        ].map((b, i) => (
                            <Grid item xs={12} sm={6} md={3} key={i}>
                                <Box textAlign="center" sx={{ py: 3 }}>
                                    <Typography variant="h1" sx={{ mb: 2, fontSize: '4rem' }}>{b.icon}</Typography>
                                    <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ fontSize: '1.3rem' }}>
                                        {b.title}
                                    </Typography>
                                    <Typography color="text.secondary" sx={{ fontSize: '1.1rem' }}>
                                        {b.desc}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Container>

            {/* Dialog chi tiết sản phẩm */}
            <ProductDetailDialog
                product={detailProduct}
                open={!!detailProduct}
                onClose={closeDetail}
                selectedQuantity={selectedQuantity}
                setSelectedQuantity={setSelectedQuantity}
                addToCart={addToCartFromDetail}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
            />

            {/* Chat FAB */}
            <Fab
                color="success"
                sx={{
                    position: 'fixed',
                    bottom: 24,
                    right: 24,
                    width: 64,
                    height: 64,
                    '&:hover': {
                        transform: 'scale(1.1)',
                        boxShadow: 6
                    },
                    transition: 'all 0.3s ease'
                }}
                aria-label="chat"
            >
                <Chat sx={{ fontSize: '1.8rem' }} />
            </Fab>
        </Box>
    );
};

export default HomePage;