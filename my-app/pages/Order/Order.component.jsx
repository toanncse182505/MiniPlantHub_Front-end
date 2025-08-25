import React, { useState, useEffect } from 'react';
import {
    Container, Grid, Card, CardContent, Typography, Button, Box,
    Chip, IconButton, Divider, Paper, Avatar, Tab, Tabs,
    Dialog, DialogTitle, DialogContent, DialogActions, 
    List, ListItem, ListItemIcon, ListItemText, Alert,
    CircularProgress, Snackbar
} from '@mui/material';

import {
    LocalShipping, CheckCircle, Cancel, Schedule,
    Refresh, Phone, LocationOn, Chat, Star, ArrowBack,
    Receipt, Warning, Inventory, ShoppingCart
} from '@mui/icons-material';

import { 
    fetchOrders, 
    fetchOrderDetail, 
    cancelOrder, 
    transformOrderData 
} from '../../services/orderService';

const OrderManagement = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [cancelDialog, setCancelDialog] = useState({ open: false, orderId: null });
    const [reviewDialog, setReviewDialog] = useState({ open: false, product: null });
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

    // Load orders on component mount
    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            setLoading(true);
            setError('');
            
            const backendOrders = await fetchOrders();
            const transformedOrders = backendOrders.map(transformOrderData);
            setOrders(transformedOrders);
            
        } catch (err) {
            console.error('Failed to load orders:', err);
            setError(err.message || 'Không thể tải danh sách đơn hàng');
            
            // Redirect to login if not authenticated
            if (err.message.includes('chưa đăng nhập')) {
                window.location.href = '/login';
            }
        } finally {
            setLoading(false);
        }
    };

    const handleOrderClick = async (order) => {
        try {
            // Fetch detailed order info from backend
            const detailOrder = await fetchOrderDetail(order.id);
            const transformedDetail = transformOrderData(detailOrder);
            setSelectedOrder(transformedDetail);
        } catch (err) {
            console.error('Failed to load order detail:', err);
            showSnackbar('Không thể tải chi tiết đơn hàng', 'error');
        }
    };

    const handleCancelOrder = async (orderId) => {
        try {
            setCancelDialog({ open: false, orderId: null });
            setLoading(true);

            await cancelOrder(orderId);
            
            // Reload orders to get updated status
            await loadOrders();
            
            showSnackbar('Đơn hàng đã được hủy thành công', 'success');
            
            // If viewing detail of cancelled order, go back to list
            if (selectedOrder && selectedOrder.id === orderId) {
                setSelectedOrder(null);
            }
            
        } catch (err) {
            console.error('Failed to cancel order:', err);
            showSnackbar(err.message || 'Không thể hủy đơn hàng', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleReorder = (order) => {
        // Implement reorder logic - redirect to cart with order items
        console.log('Reorder:', order.id);
        showSnackbar('Chức năng đặt lại đang được phát triển', 'info');
    };

    const showSnackbar = (message, severity = 'info') => {
        setSnackbar({ open: true, message, severity });
    };

    const getStatusInfo = (status) => {
        const statusMap = {
            processing: { label: 'Đang xử lý', color: 'warning', icon: <Schedule /> },
            shipping: { label: 'Đang giao hàng', color: 'info', icon: <LocalShipping /> },
            delivered: { label: 'Đã giao hàng', color: 'success', icon: <CheckCircle /> },
            cancelled: { label: 'Đã hủy', color: 'error', icon: <Cancel /> }
        };
        return statusMap[status] || statusMap.processing;
    };

    const filterOrdersByStatus = (status) => {
        if (status === 'all') {
            return orders.filter(order => order.status !== 'cancelled');
        }
        return orders.filter(order => order.status === status);
    };

    const getTabOrders = () => {
        const tabs = ['all', 'processing', 'shipping', 'delivered'];
        return filterOrdersByStatus(tabs[activeTab]);
    };

    // Show loading spinner
    if (loading && orders.length === 0) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                <CircularProgress size={60} sx={{ color: '#4CAF50' }} />
            </Box>
        );
    }

    // Show error state
    if (error && orders.length === 0) {
        return (
            <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
                <Paper sx={{ p: 4 }}>
                    <Warning sx={{ fontSize: 80, color: '#f44336', mb: 2 }} />
                    <Typography variant="h6" color="error" gutterBottom>
                        Không thể tải đơn hàng
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        {error}
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={loadOrders}
                        sx={{ backgroundColor: '#4CAF50', '&:hover': { backgroundColor: '#45a049' } }}
                    >
                        Thử lại
                    </Button>
                </Paper>
            </Container>
        );
    }

    // Order detail view (existing code remains the same)
    if (selectedOrder) {
        return (
            <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: 3 }}>
                <Container maxWidth="lg">
                    <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                        <IconButton onClick={() => setSelectedOrder(null)} sx={{ color: '#4CAF50' }}>
                            <ArrowBack />
                        </IconButton>
                        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                            Chi tiết đơn hàng #{selectedOrder.orderNumber || selectedOrder.id}
                        </Typography>
                        <Chip
                            label={getStatusInfo(selectedOrder.status).label}
                            color={getStatusInfo(selectedOrder.status).color}
                            icon={getStatusInfo(selectedOrder.status).icon}
                        />
                    </Box>

                    <Grid container spacing={3}>
                        <Grid item xs={12} md={8}>
                            {/* Tracking Timeline */}
                            <Paper sx={{ p: 3, mb: 3 }}>
                                <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
                                    <LocalShipping sx={{ mr: 1, color: '#4CAF50' }} />
                                    Trạng thái đơn hàng
                                </Typography>
                                <List>
                                    {selectedOrder.tracking.map((track, idx) => (
                                        <React.Fragment key={idx}>
                                            <ListItem alignItems="flex-start">
                                                <ListItemIcon>
                                                    {idx === selectedOrder.tracking.length - 1
                                                        ? <CheckCircle color="success" />
                                                        : <Schedule color="action" />}
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={
                                                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                                            {track.status}
                                                        </Typography>
                                                    }
                                                    secondary={
                                                        <>
                                                            <Typography variant="body2" color="text.secondary">
                                                                {track.desc}
                                                            </Typography>
                                                            <Typography variant="caption" color="text.secondary">
                                                                {track.time}
                                                            </Typography>
                                                        </>
                                                    }
                                                />
                                            </ListItem>
                                            {idx < selectedOrder.tracking.length - 1 && <Divider />}
                                        </React.Fragment>
                                    ))}
                                </List>
                            </Paper>

                            {/* Order Items */}
                            <Paper sx={{ p: 3, mb: 3 }}>
                                <Typography variant="h6" sx={{ mb: 2 }}>Sản phẩm đã đặt</Typography>
                                {selectedOrder.items.map((item) => (
                                    <Box key={item.id} sx={{ 
                                        display: 'flex', alignItems: 'center', mb: 2, p: 2, 
                                        border: '1px solid #e0e0e0', borderRadius: 1 
                                    }}>
                                        <Avatar 
                                            src={item.img} 
                                            variant="rounded" 
                                            sx={{ width: 60, height: 60, mr: 2 }} 
                                        />
                                        <Box sx={{ flex: 1 }}>
                                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                                {item.name}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                Số lượng: {item.quantity} | Giá: {item.price.toLocaleString('vi-VN')}đ
                                            </Typography>
                                        </Box>
                                        <Box sx={{ textAlign: 'right' }}>
                                            <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                                {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                            </Typography>
                                            {selectedOrder.status === 'delivered' && (
                                                <Button
                                                    size="small"
                                                    startIcon={<Star />}
                                                    onClick={() => setReviewDialog({ open: true, product: item })}
                                                    sx={{ mt: 1, color: '#4CAF50' }}
                                                >
                                                    Đánh giá
                                                </Button>
                                            )}
                                        </Box>
                                    </Box>
                                ))}
                            </Paper>

                            {/* Delivery Info */}
                            <Paper sx={{ p: 3 }}>
                                <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                                    <LocationOn sx={{ mr: 1, color: '#4CAF50' }} />
                                    Thông tin giao hàng
                                </Typography>
                                <Typography variant="body1" sx={{ mb: 1 }}>
                                    <strong>Địa chỉ:</strong> {selectedOrder.address}
                                </Typography>
                                <Typography variant="body1" sx={{ mb: 1 }}>
                                    <strong>Điện thoại:</strong> {selectedOrder.phone}
                                </Typography>
                            </Paper>
                        </Grid>

                        <Grid item xs={12} md={4}>
                            {/* Order Summary */}
                            <Paper sx={{ p: 3, mb: 3 }}>
                                <Typography variant="h6" sx={{ mb: 2 }}>Tóm tắt đơn hàng</Typography>
                                <Box sx={{ mb: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography>Tạm tính:</Typography>
                                        <Typography>
                                            {(selectedOrder.total - selectedOrder.shipping).toLocaleString('vi-VN')}đ
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography>Phí vận chuyển:</Typography>
                                        <Typography>{selectedOrder.shipping.toLocaleString('vi-VN')}đ</Typography>
                                    </Box>
                                </Box>
                                <Divider sx={{ mb: 2 }} />
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Tổng cộng:</Typography>
                                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                        {selectedOrder.total.toLocaleString('vi-VN')}đ
                                    </Typography>
                                </Box>

                                {selectedOrder.status === 'processing' && (
                                    <Button
                                        fullWidth
                                        variant="outlined"
                                        color="error"
                                        onClick={() => setCancelDialog({ open: true, orderId: selectedOrder.id })}
                                        sx={{ mb: 1 }}
                                    >
                                        Hủy đơn hàng
                                    </Button>
                                )}

                                {selectedOrder.status === 'delivered' && (
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        onClick={() => handleReorder(selectedOrder)}
                                        sx={{ backgroundColor: '#4CAF50', '&:hover': { backgroundColor: '#45a049' } }}
                                    >
                                        <Refresh sx={{ mr: 1 }} />
                                        Đặt lại
                                    </Button>
                                )}
                            </Paper>

                            {/* Support */}
                            <Paper sx={{ p: 3 }}>
                                <Typography variant="h6" sx={{ mb: 2 }}>Hỗ trợ</Typography>
                                <Button
                                    fullWidth
                                    variant="outlined"
                                    startIcon={<Chat />}
                                    sx={{ mb: 1, borderColor: '#4CAF50', color: '#4CAF50' }}
                                >
                                    Chat hỗ trợ
                                </Button>
                                <Button
                                    fullWidth
                                    variant="outlined"
                                    startIcon={<Phone />}
                                    sx={{ borderColor: '#4CAF50', color: '#4CAF50' }}
                                >
                                    Gọi hotline
                                </Button>
                            </Paper>
                        </Grid>
                    </Grid>
                </Container>

                {/* Cancel Dialog */}
                <Dialog open={cancelDialog.open} onClose={() => setCancelDialog({ open: false, orderId: null })}>
                    <DialogTitle sx={{ display: 'flex', alignItems: 'center' }}>
                        <Warning sx={{ mr: 1, color: 'warning.main' }} />
                        Xác nhận hủy đơn hàng
                    </DialogTitle>
                    <DialogContent>
                        <Typography>Bạn có chắc chắn muốn hủy đơn hàng #{cancelDialog.orderId}?</Typography>
                        <Alert severity="info" sx={{ mt: 2 }}>
                            Đơn hàng chỉ có thể hủy khi đang trong trạng thái "Đang xử lý"
                        </Alert>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setCancelDialog({ open: false, orderId: null })}>Không</Button>
                        <Button 
                            variant="contained" 
                            color="error" 
                            onClick={() => handleCancelOrder(cancelDialog.orderId)}
                        >
                            Xác nhận hủy
                        </Button>
                    </DialogActions>
                </Dialog>
            </Box>
        );
    }

    // Main order list view
    return (
        <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: 3 }}>
            <Container maxWidth="xl">
                <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton sx={{ color: '#4CAF50' }} onClick={() => window.history.back()}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                        <Receipt sx={{ mr: 1, fontSize: 'inherit' }} />
                        Đơn hàng của bạn
                    </Typography>
                    {orders.length > 0 && (
                        <Chip
                            label={`${filterOrdersByStatus('all').length} đơn hàng`}
                            color="success"
                            icon={<ShoppingCart />}
                        />
                    )}
                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={loadOrders}
                        disabled={loading}
                        sx={{ ml: 'auto', borderColor: '#4CAF50', color: '#4CAF50' }}
                    >
                        Làm mới
                    </Button>
                </Box>

                {orders.length > 0 && (
                    <Paper sx={{ mb: 3 }}>
                        <Tabs
                            value={activeTab}
                            onChange={(e, newValue) => setActiveTab(newValue)}
                            variant="fullWidth"
                            sx={{ 
                                '& .MuiTab-root.Mui-selected': { color: '#4CAF50' }, 
                                '& .MuiTabs-indicator': { backgroundColor: '#4CAF50' } 
                            }}
                        >
                            <Tab label={`Tất cả (${filterOrdersByStatus('all').length})`} />
                            <Tab label={`Đang xử lý (${filterOrdersByStatus('processing').length})`} />
                            <Tab label={`Đang giao (${filterOrdersByStatus('shipping').length})`} />
                            <Tab label={`Đã giao (${filterOrdersByStatus('delivered').length})`} />
                        </Tabs>
                    </Paper>
                )}

                <Grid container spacing={3} direction="column">
                    {getTabOrders().map((order) => (
                        <Grid item xs={12} key={order.id}>
                            <Card sx={{ 
                                borderRadius: 3, boxShadow: 1, mb: 2, p: 1, 
                                '&:hover': { boxShadow: 4 }, transition: 'all 0.3s' 
                            }}>
                                <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                        <Box>
                                            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                                                Đơn hàng #{order.orderNumber || order.id}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                Đặt ngày: {new Date(order.date).toLocaleDateString('vi-VN')}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ textAlign: 'right', minWidth: 120 }}>
                                            <Chip
                                                label={getStatusInfo(order.status).label}
                                                color={getStatusInfo(order.status).color}
                                                icon={getStatusInfo(order.status).icon}
                                                sx={{ mb: 1, minWidth: 110 }}
                                            />
                                            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                                {order.total.toLocaleString('vi-VN')}đ
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Divider sx={{ mb: 2 }} />
                                    
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mb: 2 }}>
                                        {order.items.slice(0, 3).map((item) => (
                                            <Box key={item.id} sx={{ 
                                                display: 'flex', alignItems: 'center', 
                                                minWidth: 160, maxWidth: 200, flex: 1 
                                            }}>
                                                <Avatar 
                                                    src={item.img} 
                                                    variant="rounded" 
                                                    sx={{ width: 40, height: 40, mr: 1 }} 
                                                />
                                                <Box>
                                                    <Typography variant="body2" sx={{ 
                                                        fontWeight: 'bold', whiteSpace: 'nowrap', 
                                                        overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 120 
                                                    }}>
                                                        {item.name}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        x{item.quantity}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        ))}
                                        {order.items.length > 3 && (
                                            <Typography variant="body2" color="text.secondary" sx={{ minWidth: 80 }}>
                                                +{order.items.length - 3} sản phẩm khác
                                            </Typography>
                                        )}
                                    </Box>
                                    
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                        <LocationOn sx={{ fontSize: 18, color: '#4CAF50' }} />
                                        <Typography variant="body2" color="text.secondary" sx={{ 
                                            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' 
                                        }}>
                                            {order.address}
                                        </Typography>
                                    </Box>
                                    
                                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 'auto' }}>
                                        <Button
                                            variant="outlined"
                                            onClick={() => handleOrderClick(order)}
                                            sx={{ borderColor: '#4CAF50', color: '#4CAF50', minWidth: 120 }}
                                        >
                                            Xem chi tiết
                                        </Button>
                                        {order.status === 'processing' && (
                                            <Button
                                                variant="outlined"
                                                color="error"
                                                onClick={() => setCancelDialog({ open: true, orderId: order.id })}
                                                sx={{ minWidth: 120 }}
                                            >
                                                Hủy đơn
                                            </Button>
                                        )}
                                        {order.status === 'delivered' && (
                                            <Button
                                                variant="contained"
                                                onClick={() => handleReorder(order)}
                                                sx={{ 
                                                    backgroundColor: '#4CAF50', 
                                                    '&:hover': { backgroundColor: '#45a049' }, 
                                                    minWidth: 120 
                                                }}
                                            >
                                                Đặt lại
                                            </Button>
                                        )}
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {getTabOrders().length === 0 && !loading && (
                    <Paper sx={{ p: 4, textAlign: 'center' }}>
                        <Inventory sx={{ fontSize: 80, color: '#ccc', mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                            {activeTab === 0 
                                ? 'Chưa có đơn hàng nào' 
                                : `Chưa có đơn hàng ${
                                    activeTab === 1 ? 'đang xử lý' : 
                                    activeTab === 2 ? 'đang giao' : 'đã giao'
                                }`
                            }
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                            {activeTab === 0 
                                ? 'Hãy bắt đầu mua sắm để tạo đơn hàng đầu tiên của bạn'
                                : 'Các đơn hàng sẽ xuất hiện ở đây khi có cập nhật trạng thái'
                            }
                        </Typography>
                        <Button
                            variant="contained"
                            href="/products"
                            sx={{ mt: 2, backgroundColor: '#4CAF50', '&:hover': { backgroundColor: '#45a049' } }}
                        >
                            Bắt đầu mua sắm
                        </Button>
                    </Paper>
                )}

                {/* Cancel Dialog */}
                <Dialog open={cancelDialog.open} onClose={() => setCancelDialog({ open: false, orderId: null })}>
                    <DialogTitle sx={{ display: 'flex', alignItems: 'center' }}>
                        <Warning sx={{ mr: 1, color: 'warning.main' }} />
                        Xác nhận hủy đơn hàng
                    </DialogTitle>
                    <DialogContent>
                        <Typography>Bạn có chắc chắn muốn hủy đơn hàng #{cancelDialog.orderId}?</Typography>
                        <Alert severity="info" sx={{ mt: 2 }}>
                            Đơn hàng chỉ có thể hủy khi đang trong trạng thái "Đang xử lý"
                        </Alert>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setCancelDialog({ open: false, orderId: null })}>Không</Button>
                        <Button 
                            variant="contained" 
                            color="error" 
                            onClick={() => handleCancelOrder(cancelDialog.orderId)}
                            disabled={loading}
                        >
                            Xác nhận hủy
                        </Button>
                    </DialogActions>
                </Dialog>

                {/* Snackbar for notifications */}
                <Snackbar 
                    open={snackbar.open} 
                    autoHideDuration={6000} 
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                >
                    <Alert 
                        onClose={() => setSnackbar({ ...snackbar, open: false })} 
                        severity={snackbar.severity}
                    >
                        {snackbar.message}
                    </Alert>
                </Snackbar>
            </Container>
        </Box>
    );
};

export default OrderManagement;