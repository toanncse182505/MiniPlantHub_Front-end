import React from 'react';
import { Drawer, Box, Typography, IconButton, Accordion, AccordionSummary, AccordionDetails, FormGroup, FormControlLabel, Checkbox, Chip, Slider, Rating, Button} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CloseIcon      from '@mui/icons-material/Close';

const FilterDrawer = ({ filterDrawerOpen, setFilterDrawerOpen, categories, selectedCategories, handleCategoryChange, priceRange, setPriceRange, selectedSizes, setSelectedSizes, selectedDifficulty, setSelectedDifficulty, selectedRating, setSelectedRating, inStock, setInStock, clearAllFilters }) => (
    <Drawer
        anchor="left"
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        sx={{ '& .MuiDrawer-paper': { width: 320, p: 3 } }}
    >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" fontWeight="bold">Bộ Lọc</Typography>
            <IconButton onClick={() => setFilterDrawerOpen(false)}>
                <CloseIcon />
            </IconButton>
        </Box>
        {/* Categories */}
        <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight="600">Danh Mục</Typography>
            </AccordionSummary>
            <AccordionDetails>
                <FormGroup>
                    {categories.map(cat => (
                        <FormControlLabel
                            key={cat.id}
                            control={
                                <Checkbox
                                    checked={selectedCategories.has(cat.id)}
                                    onChange={() => handleCategoryChange(cat.id)}
                                    color="success"
                                />
                            }
                            label={
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                                    <span>{cat.name}</span>
                                    <Chip size="small" label={cat.count} sx={{ ml: 1 }} />
                                </Box>
                            }
                        />
                    ))}
                </FormGroup>
            </AccordionDetails>
        </Accordion>
        {/* Price Range */}
        <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight="600">Khoảng Giá</Typography>
            </AccordionSummary>
            <AccordionDetails>
                <Box sx={{ px: 1 }}>
                    <Slider
                        value={priceRange}
                        onChange={(e, newValue) => setPriceRange(newValue)}
                        valueLabelDisplay="auto"
                        valueLabelFormat={value => `${(value/1000).toFixed(0)}k`}
                        min={0}
                        max={1000000}
                        step={10000}
                        sx={{ color: '#4CAF50' }}
                    />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                        <Typography variant="body2">{(priceRange[0]/1000).toFixed(0)}k</Typography>
                        <Typography variant="body2">{(priceRange[1]/1000).toFixed(0)}k</Typography>
                    </Box>
                </Box>
            </AccordionDetails>
        </Accordion>
        {/* Size */}
        <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight="600">Kích Thước</Typography>
            </AccordionSummary>
            <AccordionDetails>
                <FormGroup>
                    {['small', 'medium', 'large'].map(size => (
                        <FormControlLabel
                            key={size}
                            control={
                                <Checkbox
                                    checked={selectedSizes.has(size)}
                                    onChange={() => {
                                        const newSizes = new Set(selectedSizes);
                                        if (newSizes.has(size)) {
                                            newSizes.delete(size);
                                        } else {
                                            newSizes.add(size);
                                        }
                                        setSelectedSizes(newSizes);
                                    }}
                                    color="success"
                                />
                            }
                            label={size === 'small' ? 'Nhỏ' : size === 'medium' ? 'Vừa' : 'Lớn'}
                        />
                    ))}
                </FormGroup>
            </AccordionDetails>
        </Accordion>
        {/* Difficulty */}
        <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight="600">Độ Khó Chăm Sóc</Typography>
            </AccordionSummary>
            <AccordionDetails>
                <FormGroup>
                    {['easy', 'medium', 'hard'].map(difficulty => (
                        <FormControlLabel
                            key={difficulty}
                            control={
                                <Checkbox
                                    checked={selectedDifficulty.has(difficulty)}
                                    onChange={() => {
                                        const newDifficulty = new Set(selectedDifficulty);
                                        if (newDifficulty.has(difficulty)) {
                                            newDifficulty.delete(difficulty);
                                        } else {
                                            newDifficulty.add(difficulty);
                                        }
                                        setSelectedDifficulty(newDifficulty);
                                    }}
                                    color="success"
                                />
                            }
                            label={difficulty === 'easy' ? 'Dễ' : difficulty === 'medium' ? 'Trung bình' : 'Khó'}
                        />
                    ))}
                </FormGroup>
            </AccordionDetails>
        </Accordion>
        {/* Rating */}
        <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight="600">Đánh Giá</Typography>
            </AccordionSummary>
            <AccordionDetails>
                <Box>
                    {[4, 3, 2, 1].map(rating => (
                        <FormControlLabel
                            key={rating}
                            control={
                                <Checkbox
                                    checked={selectedRating === rating}
                                    onChange={() => setSelectedRating(selectedRating === rating ? 0 : rating)}
                                    color="success"
                                />
                            }
                            label={
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <Rating value={rating} size="small" readOnly />
                                    <Typography variant="body2" sx={{ ml: 1 }}>trở lên</Typography>
                                </Box>
                            }
                        />
                    ))}
                </Box>
            </AccordionDetails>
        </Accordion>
        {/* Stock */}
        <Box sx={{ mt: 2 }}>
            <FormControlLabel
                control={
                    <Checkbox
                        checked={inStock}
                        onChange={e => setInStock(e.target.checked)}
                        color="success"
                    />
                }
                label="Chỉ hiển thị sản phẩm còn hàng"
            />
        </Box>
        {/* Clear Filters */}
        <Button
            variant="outlined"
            fullWidth
            onClick={clearAllFilters}
            sx={{ mt: 3, borderColor: '#4CAF50', color: '#4CAF50' }}
        >
            Xóa Tất Cả Bộ Lọc
        </Button>
    </Drawer>
);

export default FilterDrawer;