import React, { useState, useEffect } from 'react';
import {
    Avatar, IconButton, Menu, MenuItem, Typography, Box, Divider,
    ListItemIcon, ListItemText, Chip
} from '@mui/material';
import {
    Person, Logout, Settings, AccountCircle, ShoppingBag, 
    Favorite, Receipt, KeyboardArrowDown
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function UserProfileMenu() {
    const [anchorEl, setAnchorEl] = useState(null);
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout();
        handleMenuClose();
        navigate('/');
    };

    const handleProfileClick = () => {
        handleMenuClose();
        navigate('/profile');
    };

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    if (!user) {
        return null;
    }

    return (
        <>
            <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={handleMenuOpen}>
                <Avatar
                    sx={{
                        width: 32,
                        height: 32,
                        bgcolor: 'rgba(255,255,255,0.2)',
                        fontSize: '0.9rem',
                        fontWeight: 'bold',
                        mr: 1
                    }}
                >
                    {getInitials(user.fullName)}
                </Avatar>
                <Typography
                    variant="body2"
                    sx={{
                        color: 'white',
                        fontWeight: 600,
                        display: { xs: 'none', md: 'block' },
                        maxWidth: 120,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                    }}
                >
                    {user.fullName || user.username}
                </Typography>
                <KeyboardArrowDown sx={{ color: 'white', ml: 0.5 }} />
            </Box>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                PaperProps={{
                    sx: {
                        mt: 1,
                        minWidth: 200,
                        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                        borderRadius: 2,
                        border: '1px solid rgba(0,0,0,0.08)'
                    }
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                {/* User Info Header */}
                <Box sx={{ p: 2, borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                    <Typography variant="subtitle2" fontWeight="bold" sx={{ color: '#2E7D32' }}>
                        {user.fullName || user.username}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {user.email}
                    </Typography>
                    <Chip 
                        label="Đã xác thực" 
                        size="small" 
                        color="success" 
                        sx={{ mt: 1, fontSize: '0.7rem' }}
                    />
                </Box>

                <MenuItem onClick={handleProfileClick}>
                    <ListItemIcon>
                        <AccountCircle fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Hồ sơ cá nhân" />
                </MenuItem>

                <MenuItem onClick={() => { handleMenuClose(); navigate('/products'); }}>
                    <ListItemIcon>
                        <ShoppingBag fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Sản phẩm" />
                </MenuItem>

                <MenuItem onClick={() => { handleMenuClose(); navigate('/order'); }}>
                    <ListItemIcon>
                        <Receipt fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Đơn hàng" />
                </MenuItem>

                <MenuItem onClick={() => { handleMenuClose(); navigate('/'); }}>
                    <ListItemIcon>
                        <Favorite fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Yêu thích" />
                </MenuItem>

                <Divider />

                <MenuItem onClick={() => { handleMenuClose(); navigate('/'); }}>
                    <ListItemIcon>
                        <Settings fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Cài đặt" />
                </MenuItem>

                <Divider />

                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                    <ListItemIcon>
                        <Logout fontSize="small" color="error" />
                    </ListItemIcon>
                    <ListItemText primary="Đăng xuất" />
                </MenuItem>
            </Menu>
        </>
    );
}

export default UserProfileMenu;
