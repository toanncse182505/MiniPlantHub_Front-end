import React from 'react';
import { Box, Typography, Button, Grid } from '@mui/material';

const ProductsGrid = ({ currentProducts, viewMode, ProductCard }) => {
    if (currentProducts.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h5" color="text.secondary" gutterBottom>
                    Không tìm thấy sản phẩm nào
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
                </Typography>
                <Button
                    variant="outlined"
                    sx={{ borderColor: '#4CAF50', color: '#4CAF50' }}
                    onClick={() => window.location.reload()}
                >
                    Xóa tất cả bộ lọc
                </Button>
            </Box>
        );
    }
    return (
        <Grid
            container
            spacing={viewMode === 'grid' ? 3 : 2}
            sx={{ mb: 4 }}
        >
            {currentProducts.map(product => (
                <Grid
                    item
                    xs={12}
                    sm={viewMode === 'grid' ? 6 : 12}
                    md={viewMode === 'grid' ? 4 : 12}
                    lg={viewMode === 'grid' ? 3 : 12}
                    key={product.id}
                >
                    <ProductCard product={product} />
                </Grid>
            ))}
        </Grid>
    );
};

export default ProductsGrid; 