import React from 'react';
import { Box, Typography, Stack, Chip, Button } from '@mui/material';

const ActiveFilters = ({ activeFiltersCount, selectedCategories, categories, priceRange, selectedSizes, selectedDifficulty, selectedRating, inStock, handleCategoryChange, setPriceRange, setSelectedSizes, setSelectedDifficulty, setSelectedRating, setInStock, clearAllFilters }) => {
    if (activeFiltersCount === 0) return null;
    return (
        <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>Bộ lọc đang áp dụng:</Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
                {Array.from(selectedCategories).map(catId => {
                    const cat = categories.find(c => c.id === catId);
                    return (
                        <Chip
                            key={catId}
                            label={cat.name}
                            onDelete={() => handleCategoryChange(catId)}
                            color="success"
                            variant="outlined"
                            size="small"
                        />
                    );
                })}
                {(priceRange[0] > 0 || priceRange[1] < 1000000) && (
                    <Chip
                        label={`Giá: ${(priceRange[0]/1000).toFixed(0)}k - ${(priceRange[1]/1000).toFixed(0)}k`}
                        onDelete={() => setPriceRange([0, 1000000])}
                        color="success"
                        variant="outlined"
                        size="small"
                    />
                )}
                {Array.from(selectedSizes).map(size => (
                    <Chip
                        key={size}
                        label={`Kích thước: ${size === 'small' ? 'Nhỏ' : size === 'medium' ? 'Vừa' : 'Lớn'}`}
                        onDelete={() => {
                            const newSizes = new Set(selectedSizes);
                            newSizes.delete(size);
                            setSelectedSizes(newSizes);
                        }}
                        color="success"
                        variant="outlined"
                        size="small"
                    />
                ))}
                {Array.from(selectedDifficulty).map(diff => (
                    <Chip
                        key={diff}
                        label={`Độ khó: ${diff === 'easy' ? 'Dễ' : diff === 'medium' ? 'Trung bình' : 'Khó'}`}
                        onDelete={() => {
                            const newDifficulty = new Set(selectedDifficulty);
                            newDifficulty.delete(diff);
                            setSelectedDifficulty(newDifficulty);
                        }}
                        color="success"
                        variant="outlined"
                        size="small"
                    />
                ))}
                {selectedRating > 0 && (
                    <Chip
                        label={`Đánh giá: ${selectedRating}⭐ trở lên`}
                        onDelete={() => setSelectedRating(0)}
                        color="success"
                        variant="outlined"
                        size="small"
                    />
                )}
                {inStock && (
                    <Chip
                        label="Còn hàng"
                        onDelete={() => setInStock(false)}
                        color="success"
                        variant="outlined"
                        size="small"
                    />
                )}
                <Button
                    size="small"
                    onClick={clearAllFilters}
                    sx={{ color: '#666', textDecoration: 'underline' }}
                >
                    Xóa tất cả
                </Button>
            </Stack>
        </Box>
    );
};

export default ActiveFilters; 