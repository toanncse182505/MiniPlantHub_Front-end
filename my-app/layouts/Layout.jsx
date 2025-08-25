import React, { useState, useEffect } from 'react';
import {
    AppBar, Toolbar, Typography, Container, Box, IconButton, Badge, Button, Stack,
    Link as MuiLink, Grid, Tooltip, Drawer, List, ListItem, ListItemIcon, ListItemText,
    Divider, Paper, Chip, Avatar, InputBase, alpha, useScrollTrigger, Slide, useTheme,
    useMediaQuery, Collapse, ListItemButton, TextField, Menu, MenuItem, Popper, ClickAwayListener,
    MenuList, Grow
} from '@mui/material';
import {
    Menu as MenuIcon, ShoppingCart, Favorite, Person, LocalOffer, Chat, Facebook,
    Instagram, YouTube, Twitter, Home, Spa, Park, Build, WaterDrop, Receipt, Search,
    Close, ExpandLess, ExpandMore, LocationOn, Phone, Email, LocalShipping, LocalFlorist,
    Category, ArrowDropDown, ShoppingBag, Logout
} from '@mui/icons-material';
import CartDrawer from '../pages/Products/components/CartDrawer';
import UserProfileMenu from '../components/UserProfileMenu';
import { useAuth } from '../contexts/AuthContext';

// Dropdown Menu Component
function DropdownMenu({ anchorEl, open, onClose, items, title, isDiy }) {
    const handleCategoryClick = (name, subCategory) => {
        if (isDiy && subCategory) {
            window.location.href = `/products?category=Phụ%20Kiện%20%26%20DIY&subCategory=${encodeURIComponent(subCategory)}`;
        } else {
            window.location.href = `/products?category=${encodeURIComponent(name)}`;
        }
        onClose();
    };
    return (
        <Popper open={open} anchorEl={anchorEl} role={undefined} transition disablePortal>
            {({ TransitionProps, placement }) => (
                <Grow
                    {...TransitionProps}
                    style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
                >
                    <Paper sx={{ 
                        mt: 1, 
                        minWidth: 200, 
                        bgcolor: 'white', 
                        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                        borderRadius: 2,
                        border: '1px solid rgba(0,0,0,0.08)',
                        fontFamily: 'Roboto, Arial, Helvetica, sans-serif'
                    }}>
                        <ClickAwayListener onClickAway={onClose}>
                            <MenuList>
                                <MenuItem sx={{ bgcolor: '#f5f5f5', fontWeight: 600, fontSize: '0.95rem', fontFamily: 'Roboto, Arial, Helvetica, sans-serif' }} onClick={() => handleCategoryClick(title)}>
                                    <LocalFlorist sx={{ mr: 1, color: '#4CAF50', fontSize: 20 }} />
                                    Tất cả {title}
                                </MenuItem>
                                <Divider />
                                {items.map((item, index) => (
                                    <MenuItem 
                                        key={index} 
                                        onClick={() => handleCategoryClick(item.name, item.subCategory)}
                                        sx={{ 
                                            '&:hover': { bgcolor: '#f0f8f0' },
                                            py: 1,
                                            fontFamily: 'Roboto, Arial, Helvetica, sans-serif',
                                            fontSize: '0.95rem'
                                        }}
                                    >
                                        {item.icon}
                                        <Typography sx={{ ml: 1, fontFamily: 'Roboto, Arial, Helvetica, sans-serif' }}>{item.name}</Typography>
                                    </MenuItem>
                                ))}
                            </MenuList>
                        </ClickAwayListener>
                    </Paper>
                </Grow>
            )}
        </Popper>
    );
}

// Navbar SearchBar Component
// function NavbarSearchBar() {
//     const [searchValue, setSearchValue] = useState("");
//     const handleSubmit = (e) => {
//         e.preventDefault();
//         if (searchValue.trim()) {
//             window.location.href = `/products?search=${encodeURIComponent(searchValue.trim())}`;
//         } else {
//             window.location.href = "/products";
//         }
//     };
//     return (
//         <Paper
//             component="form"
//             onSubmit={handleSubmit}
//             sx={{
//                 p: '2px 8px',
//                 display: 'flex',
//                 alignItems: 'center',
//                 width: 400,
//                 borderRadius: 25,
//                 bgcolor: alpha('#fff', 0.15),
//                 fontFamily: 'Roboto, Arial, Helvetica, sans-serif'
//             }}
//         >
//             <InputBase
//                 sx={{ ml: 1, flex: 1, color: 'white', fontFamily: 'Roboto, Arial, Helvetica, sans-serif' }}
//                 placeholder="Tìm cây cảnh..."
//                 value={searchValue}
//                 onChange={e => setSearchValue(e.target.value)}
//                 inputProps={{ 'aria-label': 'search' }}
//             />
//             <IconButton type="submit" sx={{ color: 'white' }} aria-label="search">
//                 <Search />
//             </IconButton>
//         </Paper>
//     );
// }

// Header Component
export function Header({ cart = [], cartTotal = 0, removeFromCart, updateCartQuantity, orders = [] }) {
    const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [productsAnchor, setProductsAnchor] = useState(null);
    const [diyAnchor, setDiyAnchor] = useState(null);
    const { user, logout } = useAuth();
    
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
    const isTablet = useMediaQuery(theme.breakpoints.down('md'));
    
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

    const productCategories = [
        // { name: 'Cây Sen Đá', icon: <Spa fontSize="small" /> },
        { name: 'Cây Trong Nhà', icon: <Home fontSize="small" /> },
        // { name: 'Cây Ngoài Trời', icon: <Park fontSize="small" /> },

    ];

    const diyCategories = [
        { name: 'Chậu Cây', icon: <Category fontSize="small" />, subCategory: 'chậu cây' },
        { name: 'Đất Trồng', icon: <Spa fontSize="small" />, subCategory: 'đất trồng' },
        { name: 'Phân Bón', icon: <LocalFlorist fontSize="small" />, subCategory: 'phân bón' },
        { name: 'Dụng Cụ', icon: <Build fontSize="small" />, subCategory: 'dụng cụ' },
        { name: 'Trang Trí', icon: <LocalOffer fontSize="small" />, subCategory: 'trang trí' },
        { name: 'Đèn', icon: <LocalOffer fontSize="small" />, subCategory: 'đèn' },
    ];

    return (
        <>
            {/* Announcement Bar */}
            {/* <Box sx={{ bgcolor: 'linear-gradient(90deg, #4CAF50 0%, #66BB6A 100%)', color: 'white', py: 0.5 }}>
                <Container maxWidth="lg">
                    <Typography variant="body2" textAlign="center" sx={{ fontWeight: 500 }}>
                        🎉 Miễn phí vận chuyển cho đơn hàng trên 500.000đ - Ưu đãi tháng 7!
                    </Typography>
                </Container>
            </Box> */}

            <AppBar 
                position="sticky" 
                elevation={scrolled ? 4 : 0}
                sx={{ 
                    background: scrolled 
                        ? 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 100%)'
                        : 'linear-gradient(135deg, #1B5E20 0%, #388E3C 100%)',
                    transition: 'all 0.3s ease-in-out'
                }}
            >
                <Container maxWidth="100%">
                    <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
                        {/* Logo */}
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            {isMobile && (
                                <IconButton color="inherit" onClick={() => setMobileMenuOpen(true)} sx={{ mr: 1 }}>
                                    <MenuIcon />
                                </IconButton>
                            )}
                            <Box
                                sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                                onClick={() => window.location.href = '/'}
                                role="button"
                                tabIndex={0}
                                aria-label="Về trang chủ"
                                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') window.location.href = '/'; }}
                            >
                                <LocalFlorist sx={{ fontSize: 32, mr: 1, color: '#C8E6C9' }} />
                                <Typography variant="h5" sx={{ fontWeight: 700, color: '#C8E6C9' }}>
                                    Mini Plant Hub
                                </Typography>
                            </Box>
                        </Box>

                        {/* Search Bar */}
                        {/* {!isTablet && (
                            <NavbarSearchBar />
                        )} */}

                        {/* Desktop Navigation */}
                        {!isMobile && (
                            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ ml: 2 }}>
                                <MuiLink href="/" sx={{ color: 'white', textDecoration: 'none', fontWeight: 600, fontFamily: 'Roboto, Arial, Helvetica, sans-serif', fontSize: '1rem', textTransform: 'uppercase', px: 1, py: 0.5, letterSpacing: 0.5 }}>
                                    Trang Chủ
                                </MuiLink>
                                {/* Products Dropdown */}
                                <Box>
                                    <Button
                                        color="inherit"
                                        endIcon={<ArrowDropDown />}
                                        onClick={(e) => setProductsAnchor(e.currentTarget)}
                                        sx={{ fontWeight: 600, fontFamily: 'Roboto, Arial, Helvetica, sans-serif', fontSize: '1rem', textTransform: 'uppercase', px: 1, py: 0.5, letterSpacing: 0.5 }}
                                    >
                                        Sản Phẩm
                                    </Button>
                                    <DropdownMenu
                                        anchorEl={productsAnchor}
                                        open={Boolean(productsAnchor)}
                                        onClose={() => setProductsAnchor(null)}
                                        items={productCategories}
                                        title="Sản Phẩm"
                                    />
                                </Box>
                                {/* DIY Dropdown */}
                                <Box>
                                    <Button
                                        color="inherit"
                                        endIcon={<ArrowDropDown />}
                                        onClick={(e) => setDiyAnchor(e.currentTarget)}
                                        sx={{ fontWeight: 600, fontFamily: 'Roboto, Arial, Helvetica, sans-serif', fontSize: '1rem', textTransform: 'uppercase', px: 1, py: 0.5, letterSpacing: 0.5 }}
                                    >
                                        DIY & Phụ Kiện
                                    </Button>
                                    <DropdownMenu
                                        anchorEl={diyAnchor}
                                        open={Boolean(diyAnchor)}
                                        onClose={() => setDiyAnchor(null)}
                                        items={diyCategories}
                                        title="DIY & Phụ Kiện"
                                        isDiy
                                    />
                                </Box>
                                <Box sx={{ position: 'relative' }}>
                                    <MuiLink href="/ai-consultant" sx={{ color: 'white', textDecoration: 'none', fontWeight: 600, fontFamily: 'Roboto, Arial, Helvetica, sans-serif', fontSize: '1rem', textTransform: 'uppercase', px: 1, py: 0.5, letterSpacing: 0.5 }}>
                                        Tư vấn AI
                                    </MuiLink>
                                    {/* <Chip label="Hot" size="small" sx={{ 
                                        position: 'absolute', top: -8, right: -12,
                                        bgcolor: '#ff4444', color: 'white', fontSize: '0.6rem'
                                    }} /> */}
                                </Box>
                                <MuiLink href="/feng-shui" sx={{ color: 'white', textDecoration: 'none', fontWeight: 600, fontFamily: 'Roboto, Arial, Helvetica, sans-serif', fontSize: '1rem', textTransform: 'uppercase', px: 1, py: 0.5, letterSpacing: 0.5 }}>
                                    Phong Thủy
                                </MuiLink>

                                <MuiLink href="/plant-care-reminder" sx={{ color: 'white', textDecoration: 'none', fontWeight: 600, fontFamily: 'Roboto, Arial, Helvetica, sans-serif', fontSize: '1rem', textTransform: 'uppercase', px: 1, py: 0.5, letterSpacing: 0.5 }}>
                                    Chăm cây
                                </MuiLink>
                            </Stack>
                        )}

                        {/* Action Icons */}
                        <Stack direction="row" spacing={1}>
                            <Tooltip title={`Giỏ hàng (${cartItemCount})`}>
                            <IconButton color="inherit" onClick={() => setCartDrawerOpen(true)}>
                                {/* <IconButton color="inherit" onClick={() => window.location.href = '/add-to-cart'}> */}
                                    <Badge badgeContent={cartItemCount} color="error">
                                        <ShoppingCart />
                                    </Badge>
                                </IconButton>
                            </Tooltip>
                            {/* Đơn hàng */}
                            <Tooltip title={`Đơn hàng (${orders && Array.isArray(orders) ? orders.length : 0})`}>
                                <IconButton color="inherit" onClick={() => window.location.href = '/order'}>
                                    <Badge badgeContent={orders && Array.isArray(orders) ? orders.length : 0} color="primary">
                                        <Receipt />
                                    </Badge>
                                </IconButton>
                            </Tooltip>
                            <IconButton color="inherit"><Favorite /></IconButton>
                            {user ? (
                                <UserProfileMenu />
                            ) : (
                                <>
                                    {!isMobile && (
                                        <Button variant="outlined" color="inherit" startIcon={<Person />} onClick={() => window.location.href = '/login'}>
                                            Đăng Nhập
                                        </Button>
                                    )}
                                    {isMobile && (
                                        <IconButton color="inherit" onClick={() => window.location.href = '/login'}>
                                            <Person />
                                        </IconButton>
                                    )}
                                </>
                            )}
                        </Stack>
                    </Toolbar>
                </Container>
            </AppBar>
            {/* Cart Drawer tích hợp lại */}
            <CartDrawer
                open={cartDrawerOpen}
                onClose={() => setCartDrawerOpen(false)}
                cart={cart}
                cartTotal={cartTotal}
                removeFromCart={removeFromCart}
                updateCartQuantity={updateCartQuantity}
            />

            {/* Mobile Menu Drawer */}
            <Drawer
                anchor="left"
                open={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
                PaperProps={{
                    sx: { width: 280 }
                }}
            >
                <Box sx={{ p: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                        <LocalFlorist sx={{ fontSize: 28, mr: 1, color: '#4CAF50' }} />
                        <Typography variant="h6" fontWeight="bold" sx={{ color: '#2E7D32' }}>
                            Mini Plant Hub
                        </Typography>
                        <IconButton 
                            onClick={() => setMobileMenuOpen(false)}
                            sx={{ ml: 'auto' }}
                        >
                            <Close />
                        </IconButton>
                    </Box>

                    <List>
                        <ListItem button onClick={() => { setMobileMenuOpen(false); window.location.href = '/'; }}>
                            <ListItemIcon><Home /></ListItemIcon>
                            <ListItemText primary="Trang Chủ" />
                        </ListItem>
                        <ListItem button onClick={() => { setMobileMenuOpen(false); window.location.href = '/products'; }}>
                            <ListItemIcon><ShoppingBag /></ListItemIcon>
                            <ListItemText primary="Sản Phẩm" />
                        </ListItem>
                        <ListItem button onClick={() => { setMobileMenuOpen(false); window.location.href = '/ai-consultant'; }}>
                            <ListItemIcon><Chat /></ListItemIcon>
                            <ListItemText primary="Tư vấn AI" />
                        </ListItem>
                        <ListItem button onClick={() => { setMobileMenuOpen(false); window.location.href = '/feng-shui'; }}>
                            <ListItemIcon><Spa /></ListItemIcon>
                            <ListItemText primary="Phong Thủy" />
                        </ListItem>
                        <ListItem button onClick={() => { setMobileMenuOpen(false); window.location.href = '/plant-care-reminder'; }}>
                            <ListItemIcon><WaterDrop /></ListItemIcon>
                            <ListItemText primary="Chăm cây" />
                        </ListItem>
                    </List>

                    <Divider sx={{ my: 2 }} />

                    {user ? (
                        <List>
                            <ListItem button onClick={() => { setMobileMenuOpen(false); window.location.href = '/profile'; }}>
                                <ListItemIcon><Person /></ListItemIcon>
                                <ListItemText primary="Hồ sơ cá nhân" />
                            </ListItem>
                            <ListItem button onClick={() => { setMobileMenuOpen(false); window.location.href = '/order'; }}>
                                <ListItemIcon><Receipt /></ListItemIcon>
                                <ListItemText primary="Đơn hàng" />
                            </ListItem>
                            <ListItem button onClick={() => { 
                                setMobileMenuOpen(false); 
                                logout();
                            }}>
                                <ListItemIcon><Logout /></ListItemIcon>
                                <ListItemText primary="Đăng xuất" />
                            </ListItem>
                        </List>
                    ) : (
                        <Box sx={{ p: 2 }}>
                            <Button
                                variant="contained"
                                fullWidth
                                startIcon={<Person />}
                                onClick={() => { setMobileMenuOpen(false); window.location.href = '/login'; }}
                                sx={{ bgcolor: '#4CAF50', '&:hover': { bgcolor: '#388E3C' } }}
                            >
                                Đăng Nhập
                            </Button>
                        </Box>
                    )}
                </Box>
            </Drawer>
        </>
    );
}

// Compact Footer Component
export function Footer() {
    const [email, setEmail] = useState('');

    return (
        <Box component="footer" sx={{ bgcolor: '#1B5E20', color: 'white', mt: 8 }}>
            <Container maxWidth="lg">
                {/* Newsletter */}
                <Box sx={{ py: 4, textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <Typography variant="h6" gutterBottom>Đăng Ký Nhận Tin</Typography>
                    <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
                        Nhận thông tin sản phẩm mới và ưu đãi đặc biệt
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, maxWidth: 400, mx: 'auto' }}>
                        <TextField
                            size="small"
                            fullWidth
                            placeholder="Email của bạn"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                        />
                        <Button variant="contained" sx={{ bgcolor: '#4CAF50' }}>
                            Đăng Ký
                        </Button>
                    </Box>
                </Box>

                {/* Main Footer */}
                <Grid container spacing={4} sx={{ py: 4 }}>
                    {/* Company Info */}
                    <Grid item xs={12} md={4}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <LocalFlorist sx={{ fontSize: 32, mr: 1, color: '#4CAF50' }} />
                            <Typography variant="h6" fontWeight="bold">Mini Plant Hub</Typography>
                        </Box>
                        <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
                            Chuyên cung cấp cây cảnh chất lượng cao và phụ kiện trang trí.
                        </Typography>
                        <Stack spacing={1}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <LocationOn sx={{ fontSize: 16, mr: 1 }} />
                                <Typography variant="body2">123 Đường Cây Xanh, Q.1, TP.HCM</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Phone sx={{ fontSize: 16, mr: 1 }} />
                                <Typography variant="body2">0123 456 789</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Email sx={{ fontSize: 16, mr: 1 }} />
                                <Typography variant="body2">info@miniplanthub.com</Typography>
                            </Box>
                        </Stack>
                    </Grid>

                    {/* Quick Links */}
                    <Grid item xs={12} md={4}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#4CAF50' }}>Liên Kết</Typography>
                        <Grid container>
                            <Grid item xs={6}>
                                <Stack spacing={1}>
                                    <MuiLink href="/" sx={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Trang Chủ</MuiLink>
                                    <MuiLink href="#" onClick={() => window.location.href='/products?category=' + encodeURIComponent('Tất cả Sản Phẩm')} sx={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontFamily: 'Roboto, Arial, Helvetica, sans-serif' }}>Sản Phẩm</MuiLink>
                                    <MuiLink href="#" onClick={() => window.location.href='/products?category=' + encodeURIComponent('DIY & Phụ Kiện')} sx={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontFamily: 'Roboto, Arial, Helvetica, sans-serif' }}>DIY & Phụ Kiện</MuiLink>
                                </Stack>
                            </Grid>
                            <Grid item xs={6}>
                                <Stack spacing={1}>
                                    <MuiLink href="/blog" sx={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Blog</MuiLink>
                                    <MuiLink href="/sale" sx={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Khuyến Mãi</MuiLink>
                                    <MuiLink href="/contact" sx={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Liên Hệ</MuiLink>
                                </Stack>
                            </Grid>
                        </Grid>
                    </Grid>

                    {/* Services & Social */}
                    <Grid item xs={12} md={4}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#4CAF50' }}>Dịch Vụ</Typography>
                        <Stack spacing={1} sx={{ mb: 3 }}>
                            <Typography variant="body2">✓ Miễn phí vận chuyển</Typography>
                            <Typography variant="body2">✓ Bảo hành cây trồng</Typography>
                            <Typography variant="body2">✓ Tư vấn 24/7</Typography>
                            <Typography variant="body2">✓ Thanh toán an toàn</Typography>
                        </Stack>
                        
                        <Typography variant="subtitle2" gutterBottom>Theo dõi chúng tôi</Typography>
                        <Stack direction="row" spacing={1}>
                            <IconButton sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                                <Facebook />
                            </IconButton>
                            <IconButton sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                                <Instagram />
                            </IconButton>
                            <IconButton sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                                <YouTube />
                            </IconButton>
                        </Stack>
                    </Grid>
                </Grid>

                {/* Bottom */}
                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                <Box sx={{ py: 2, textAlign: 'center' }}>
                    <Typography variant="body2" sx={{ opacity: 0.7 }}>
                        © 2025 Mini Plant Hub. All rights reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
}