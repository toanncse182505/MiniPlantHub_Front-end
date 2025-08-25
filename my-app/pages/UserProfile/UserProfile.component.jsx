import React, { useState, useEffect } from 'react';
import {
    Container, Box, Typography, Paper, Stack, Avatar, Button, Divider,
    List, ListItem, ListItemIcon, ListItemText, IconButton, Menu, MenuItem,
    Chip, Grid, Card, CardContent
} from '@mui/material';
import {
    Person, Email, Phone, Logout, Settings, AccountCircle, 
    ShoppingBag, Favorite, Receipt, LocationOn, CalendarToday
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

function UserProfile() {
    const [anchorEl, setAnchorEl] = useState(null);
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    useEffect(() => {
        if (!user) {
            // Redirect to login if not authenticated
            navigate('/login');
        }
    }, [user, navigate]);

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleProfileClick = () => {
        handleMenuClose();
        // Could navigate to a detailed profile page
        console.log('Profile clicked');
    };

    if (!user) {
        return null; // Will redirect to login
    }

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
                {/* Header */}
                <Box sx={{ 
                    background: 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 100%)',
                    color: 'white',
                    p: 4,
                    textAlign: 'center'
                }}>
                    <Avatar
                        sx={{
                            width: 80,
                            height: 80,
                            mx: 'auto',
                            mb: 2,
                            bgcolor: 'rgba(255,255,255,0.2)',
                            fontSize: '2rem',
                            fontWeight: 'bold'
                        }}
                    >
                        {getInitials(user.fullName)}
                    </Avatar>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        {user.fullName || user.username}
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                        {user.email}
                    </Typography>
                    <Chip 
                        label="Đã xác thực" 
                        color="success" 
                        size="small" 
                        sx={{ mt: 1, bgcolor: 'rgba(255,255,255,0.2)' }}
                    />
                </Box>

                {/* Content */}
                <Box sx={{ p: 4 }}>
                    <Grid container spacing={3}>
                        {/* User Info */}
                        <Grid item xs={12} md={6}>
                            <Typography variant="h6" gutterBottom sx={{ color: '#2E7D32', mb: 2 }}>
                                Thông Tin Cá Nhân
                            </Typography>
                            <List>
                                <ListItem>
                                    <ListItemIcon>
                                        <Person color="primary" />
                                    </ListItemIcon>
                                    <ListItemText 
                                        primary="Tên đăng nhập"
                                        secondary={user.username}
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <Email color="primary" />
                                    </ListItemIcon>
                                    <ListItemText 
                                        primary="Email"
                                        secondary={user.email}
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <Phone color="primary" />
                                    </ListItemIcon>
                                    <ListItemText 
                                        primary="Số điện thoại"
                                        secondary={user.phoneNumber || 'Chưa cập nhật'}
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <CalendarToday color="primary" />
                                    </ListItemIcon>
                                    <ListItemText 
                                        primary="Đăng nhập lần cuối"
                                        secondary={formatDate(user.loginTime)}
                                    />
                                </ListItem>
                            </List>
                        </Grid>

                        {/* Quick Actions */}
                        <Grid item xs={12} md={6}>
                            <Typography variant="h6" gutterBottom sx={{ color: '#2E7D32', mb: 2 }}>
                                Thao Tác Nhanh
                            </Typography>
                            <Stack spacing={2}>
                                <Button
                                    variant="outlined"
                                    startIcon={<ShoppingBag />}
                                    onClick={() => navigate('/products')}
                                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                                >
                                    Xem Sản Phẩm
                                </Button>
                                <Button
                                    variant="outlined"
                                    startIcon={<Receipt />}
                                    onClick={() => navigate('/order')}
                                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                                >
                                    Đơn Hàng Của Tôi
                                </Button>
                                <Button
                                    variant="outlined"
                                    startIcon={<Favorite />}
                                    onClick={() => navigate('/')}
                                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                                >
                                    Sản Phẩm Yêu Thích
                                </Button>
                                <Button
                                    variant="outlined"
                                    startIcon={<Settings />}
                                    onClick={() => navigate('/')}
                                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                                >
                                    Cài Đặt Tài Khoản
                                </Button>
                            </Stack>
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 4 }} />

                    {/* Logout Section */}
                    <Box sx={{ textAlign: 'center' }}>
                        <Button
                            variant="contained"
                            color="error"
                            startIcon={<Logout />}
                            onClick={handleLogout}
                            sx={{ px: 4, py: 1.5 }}
                        >
                            Đăng Xuất
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
}

export default UserProfile;
