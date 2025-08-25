import React from 'react';
import { Box, Typography, Stack, Paper, Avatar } from '@mui/material';

const QuickCategoryFilters = ({ categories, selectedCategories, handleCategoryChange }) => (
    <Box sx={{ marginTop: '15px', marginBottom: '30px', textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom fontWeight="bold" sx={{ mb: 3 }}>
            Danh Mục Phổ Biến
        </Typography>
        <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
            flexWrap="wrap"
            sx={{ gap: 2 }}
        >
            {categories.map(cat => (
                <Paper
                    key={cat.id}
                    sx={{
                        p: 2,
                        cursor: 'pointer',
                        minWidth: '140px',
                        textAlign: 'center',
                        bgcolor: selectedCategories.has(cat.id) ? '#E8F5E8' : 'white',
                        border: selectedCategories.has(cat.id) ? '2px solid #4CAF50' : '1px solid #ddd',
                        '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: 4,
                            bgcolor: selectedCategories.has(cat.id) ? '#E0F2E0' : '#f5f5f5'
                        },
                        transition: 'all 0.2s ease'
                    }}
                    onClick={() => handleCategoryChange(cat.id)}
                >
                    <Avatar sx={{
                        bgcolor: cat.color,
                        width: 40,
                        height: 40,
                        mx: 'auto',
                        mb: 1
                    }}>
                        {cat.icon}
                    </Avatar>
                    <Typography variant="body2" fontWeight="600">
                        {cat.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {cat.count} sản phẩm
                    </Typography>
                </Paper>
            ))}
        </Stack>
    </Box>
);

export default QuickCategoryFilters;