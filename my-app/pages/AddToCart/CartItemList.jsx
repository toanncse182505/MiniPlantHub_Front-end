import React from 'react';
import { Paper, Box, Checkbox, Typography, Card, CardContent, Grid, Avatar, Chip, IconButton } from '@mui/material';
import { Remove, Add, Delete } from '@mui/icons-material';

const CartItemList = ({ cart, selectedItems, allSelected, handleSelectAll, handleSelectItem, handleQuantityChange, handleRemoveItem }) => (
    <Paper sx={{ p: 3, mb: 3 }}>
        {/* Select All */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, pb: 2, borderBottom: '1px solid #e0e0e0' }}>
            <Checkbox
                checked={allSelected}
                onChange={(e) => handleSelectAll(e.target.checked)}
                sx={{ color: '#4CAF50', '&.Mui-checked': { color: '#4CAF50' } }}
            />
            <Typography variant="h6" sx={{ ml: 1 }}>
                Chọn tất cả ({cart.length} sản phẩm)
            </Typography>
        </Box>
        {/* Cart Items List */}
        {cart.map((item) => (
            <Card key={item.id} sx={{ mb: 2, border: selectedItems.has(item.id) ? '2px solid #4CAF50' : '1px solid #e0e0e0' }}>
                <CardContent>
                    <Grid container spacing={2} alignItems="center">
                        <Grid item xs={1}>
                            <Checkbox
                                checked={selectedItems.has(item.id)}
                                onChange={(e) => handleSelectItem(item.id, e.target.checked)}
                                sx={{ color: '#4CAF50', '&.Mui-checked': { color: '#4CAF50' } }}
                            />
                        </Grid>
                        <Grid item xs={3}>
                            <Avatar
                                src={item.img}
                                variant="rounded"
                                sx={{ width: 80, height: 80 }}
                            />
                        </Grid>
                        <Grid item xs={5}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                                {item.name}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                                <Chip label={item.category || 'Cây cảnh'} size="small" color="success" variant="outlined" />
                                <Chip label={item.size || 'Trung bình'} size="small" />
                            </Box>
                            <Typography variant="body2" color="text.secondary">
                                Còn lại: {item.stock || 10} sản phẩm
                            </Typography>
                        </Grid>
                        <Grid item xs={3}>
                            <Box sx={{ textAlign: 'right' }}>
                                <Typography variant="h6" color="success.main" sx={{ fontWeight: 'bold' }}>
                                    {item.price.toLocaleString('vi-VN')}đ
                                </Typography>
                                {item.originalPrice && (
                                    <Typography variant="body2" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
                                        {item.originalPrice.toLocaleString('vi-VN')}đ
                                    </Typography>
                                )}
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', mt: 2 }}>
                                    <IconButton
                                        size="small"
                                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                    >
                                        <Remove />
                                    </IconButton>
                                    <Typography sx={{ mx: 2, minWidth: '30px', textAlign: 'center' }}>
                                        {item.quantity}
                                    </Typography>
                                    <IconButton
                                        size="small"
                                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                        disabled={item.quantity >= (item.stock || 10)}
                                    >
                                        <Add />
                                    </IconButton>
                                    <IconButton
                                        color="error"
                                        onClick={() => handleRemoveItem(item.id)}
                                        sx={{ ml: 2 }}
                                    >
                                        <Delete />
                                    </IconButton>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        ))}
    </Paper>
);

export default CartItemList; 