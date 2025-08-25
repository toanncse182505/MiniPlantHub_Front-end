import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    Container, Grid, Card, CardContent, CardMedia, CardActions, Typography, Button, Box,
    TextField, InputAdornment, IconButton, Chip, Paper, Avatar,
    Rating, Divider, Stack, Fab, Drawer, FormControl, InputLabel,
    Select, MenuItem, ToggleButtonGroup, ToggleButton, Pagination,
    Breadcrumbs, Link, CircularProgress, Alert, Snackbar, Badge
} from '@mui/material';
import {
    Search, ShoppingCart, ShoppingBag, Person, Favorite, FavoriteBorder, Menu, LocalOffer, Chat, Home,
    FilterList, GridView, ViewList, Sort, NavigateNext, Refresh, Add, Remove, FlashOn, Visibility
} from '@mui/icons-material';

// Import existing components
import FilterDrawer from './components/FilterDrawer';
import ProductCard from './components/ProductCard';
import ActiveFilters from './components/ActiveFilters';
import ProductsGrid from './components/ProductsGrid';
import QuickCategoryFilters from './components/QuickCategoryFilters';
import ProductDetailDialog from './components/ProductDetailDialog';

// Import services
import {
    fetchProducts,
    fetchProductById,
    transformProductData,
    mapFrontendCategory
} from '../../services/productService';

// ✅ Import Cart Service
import { addToCart as addToCartAPI, getCart } from '../../services/cartService';

const ProductsPage = ({ cart, removeFromCart, updateCartQuantity }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const params = new URLSearchParams(location.search);
    const initialSearch = params.get('search') || '';
    const initialCategory = params.get('category') || '';

    // States
    const [search, setSearch] = useState(initialSearch);
    const [detailProduct, setDetailProduct] = useState(null);
    const [favorites, setFavorites] = useState(new Set());
    const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('popular');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedQuantity, setSelectedQuantity] = useState(1);

    // Product data states
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // ✅ Add cart loading state
    const [addingToCart, setAddingToCart] = useState(new Set()); // Track which products are being added
    const [cartCount, setCartCount] = useState(0);
    
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

    // Filter states
    const [selectedCategories, setSelectedCategories] = useState(new Set());
    const [selectedSubCategory, setSelectedSubCategory] = useState('');
    const [priceRange, setPriceRange] = useState([0, 1000000]);
    const [selectedSizes, setSelectedSizes] = useState(new Set());
    const [selectedDifficulty, setSelectedDifficulty] = useState(new Set());
    const [selectedRating, setSelectedRating] = useState(0);
    const [inStock, setInStock] = useState(false);

    const itemsPerPage = 12;

    const categories = [
        { id: 'indoor', name: 'Cây Trong Nhà', icon: <Home />, count: 0 },
        { id: 'outdoor', name: 'Cây Ngoài Trời', icon: <LocalOffer />, count: 0 },
        { id: 'succulent', name: 'Sen Đá', icon: <Favorite />, count: 0 },
        { id: 'aquatic', name: 'Cây Thủy Sinh', icon: <Chat />, count: 0 },
        { id: 'accessories', name: 'Phụ Kiện & DIY', icon: <Menu />, count: 0 }
    ];

    // ✅ Load cart count on component mount
    useEffect(() => {
        loadCartCount();
    }, []);

    // Load products on component mount and when filters change
    useEffect(() => {
        loadProducts();
    }, [search, selectedCategories, priceRange, inStock]);

    // Handle URL params
    useEffect(() => {
        const urlCategory = params.get('category');
        const urlSearch = params.get('search');

        if (urlSearch) {
            setSearch(urlSearch);
        }

        if (urlCategory) {
            const categoryMap = {
                'Cây Trong Nhà': 'indoor',
                'Cây Ngoài Trời': 'outdoor',
                'Sen Đá': 'succulent',
                'Cây Thủy Sinh': 'aquatic',
                'Phụ Kiện & DIY': 'accessories'
            };
            const mapped = categoryMap[urlCategory];
            if (mapped) {
                setSelectedCategories(new Set([mapped]));
            }
        }
    }, [location.search]);

    // ✅ Load cart count
    const loadCartCount = async () => {
        try {
            const cartData = await getCart();
            const totalCount = cartData.items ? 
                cartData.items.reduce((sum, item) => sum + item.quantity, 0) : 0;
            setCartCount(totalCount);
        } catch (error) {
            console.error('Error loading cart count:', error);
            setCartCount(0);
        }
    };

    const loadProducts = async () => {
        try {
            setLoading(true);
            setError('');

            // Prepare filters for API
            const filters = {
                search: search.trim() || undefined,
                category: selectedCategories.size > 0 ?
                    Array.from(selectedCategories).map(mapFrontendCategory).filter(Boolean)[0] : undefined,
                minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
                maxPrice: priceRange[1] < 1000000 ? priceRange[1] : undefined,
                isActive: true,
                pageNumber: 1,
                pageSize: 100
            };

            const result = await fetchProducts(filters);

            // Extract products array từ result
            const transformedProducts = result.products
                .map(transformProductData)
                .filter(product => product !== null);

            setAllProducts(transformedProducts);

            console.log('Loaded products:', transformedProducts);

        } catch (err) {
            console.error('Failed to load products:', err);
            setError(err.message);
            showSnackbar('Không thể tải danh sách sản phẩm', 'error');
        } finally {
            setLoading(false);
        }
    };

    // ✅ Handle Add to Cart with Backend API
    const handleAddToCart = async (product, quantity = 1) => {
        const productId = product.id;

        // Check if already adding this product
        if (addingToCart.has(productId)) {
            showSnackbar('Đang thêm sản phẩm vào giỏ hàng...', 'info');
            return;
        }

        try {
            // Set loading state for this product
            setAddingToCart(prev => new Set([...prev, productId]));

            console.log(`Adding to cart: ProductId=${productId}, Quantity=${quantity}`);

            // Call Backend API
            const result = await addToCartAPI(productId, quantity);

            console.log('Add to cart result:', result);

            // Update cart count
            await loadCartCount();

            // Show success message
            showSnackbar(
                `Đã thêm "${product.name}" vào giỏ hàng`,
                'success'
            );

            // Optional: Store session ID if returned (for guest users)
            if (result.sessionId && result.sessionId.startsWith('guest_')) {
                localStorage.setItem('guestSessionId', result.sessionId);
            }

        } catch (error) {
            console.error('Add to cart error:', error);
            
            // Show error message
            showSnackbar(
                error.message || 'Không thể thêm sản phẩm vào giỏ hàng',
                'error'
            );
        } finally {
            // Remove loading state for this product
            setAddingToCart(prev => {
                const newSet = new Set(prev);
                newSet.delete(productId);
                return newSet;
            });
        }
    };

    const showSnackbar = (message, severity = 'info') => {
        setSnackbar({ open: true, message, severity });
    };

    // Open product detail dialog
    const openDetail = async (product) => {
        try {
            const detailedProduct = await fetchProductById(product.id);
            const transformedProduct = transformProductData(detailedProduct);
            setDetailProduct(transformedProduct);
            setSelectedQuantity(1);
        } catch (err) {
            console.error('Failed to load product detail:', err);
            setDetailProduct(product);
            setSelectedQuantity(1);
        }
    };

    const closeDetail = () => {
        setDetailProduct(null);
        setSelectedQuantity(1);
    };

    // ✅ Add to cart from detail dialog
    const addToCartFromDetail = async () => {
        if (detailProduct) {
            await handleAddToCart(detailProduct, selectedQuantity);
            closeDetail();
        }
    };

    // Filter logic
    const filteredProducts = useMemo(() => {
        let filtered = allProducts.filter(product => {
            const productName = product?.name || product?.productName || 'Unknown Product';
            const productCategory = product?.category || 'unknown';
            const productSubCategory = product?.subCategory || '';
            const productPrice = product?.price || 0;
            const productSize = product?.size || '';
            const productDifficulty = product?.difficulty || '';
            const productRating = product?.rating || 0;
            const productStock = product?.stock || 0;

            const matchesSearch = productName.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = selectedCategories.size === 0 || selectedCategories.has(productCategory);

            let matchesSubCategory = true;
            const isAccessories = selectedCategories.has('accessories');
            if (selectedSubCategory && isAccessories) {
                matchesSubCategory = productSubCategory === selectedSubCategory;
            }

            const matchesPrice = productPrice >= priceRange[0] && productPrice <= priceRange[1];
            const matchesSize = selectedSizes.size === 0 || selectedSizes.has(productSize);
            const matchesDifficulty = selectedDifficulty.size === 0 || selectedDifficulty.has(productDifficulty);
            const matchesRating = productRating >= selectedRating;
            const matchesStock = !inStock || productStock > 0;

            return matchesSearch && matchesCategory && matchesSubCategory && matchesPrice &&
                matchesSize && matchesDifficulty && matchesRating && matchesStock;
        });

        // Sort products
        switch (sortBy) {
            case 'price-low':
                filtered.sort((a, b) => (a?.price || 0) - (b?.price || 0));
                break;
            case 'price-high':
                filtered.sort((a, b) => (b?.price || 0) - (a?.price || 0));
                break;
            case 'rating':
                filtered.sort((a, b) => (b?.rating || 0) - (a?.rating || 0));
                break;
            case 'newest':
                filtered.sort((a, b) => new Date(b?.createdDate || 0) - new Date(a?.createdDate || 0));
                break;
            default: // popular
                filtered.sort((a, b) => (b?.sold || 0) - (a?.sold || 0));
        }

        return filtered;
    }, [allProducts, search, selectedCategories, selectedSubCategory, priceRange, selectedSizes,
        selectedDifficulty, selectedRating, inStock, sortBy]);

    // Pagination
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const currentProducts = filteredProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    // Keep existing handler functions
    const toggleFavorite = (productId) => {
        const newFavorites = new Set(favorites);
        if (newFavorites.has(productId)) {
            newFavorites.delete(productId);
        } else {
            newFavorites.add(productId);
        }
        setFavorites(newFavorites);
    };

    const handleCategoryChange = (categoryId) => {
        const newCategories = new Set(selectedCategories);
        if (newCategories.has(categoryId)) {
            newCategories.delete(categoryId);
        } else {
            newCategories.add(categoryId);
        }
        setSelectedCategories(newCategories);
        setCurrentPage(1);
    };

    const clearAllFilters = () => {
        setSelectedCategories(new Set());
        setPriceRange([0, 1000000]);
        setSelectedSizes(new Set());
        setSelectedDifficulty(new Set());
        setSelectedRating(0);
        setInStock(false);
        setCurrentPage(1);
    };

    const activeFiltersCount = selectedCategories.size +
        (priceRange[0] > 0 || priceRange[1] < 1000000 ? 1 : 0) +
        selectedSizes.size + selectedDifficulty.size +
        (selectedRating > 0 ? 1 : 0) + (inStock ? 1 : 0);

    const handleSearchSubmit = () => {
        const newParams = new URLSearchParams(location.search);
        if (search.trim()) {
            newParams.set('search', search.trim());
        } else {
            newParams.delete('search');
        }
        navigate({ pathname: location.pathname, search: newParams.toString() });
    };

    // Show loading state
    if (loading && allProducts.length === 0) {
        return (
            <Container maxWidth="xl" sx={{ py: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                    <Box sx={{ textAlign: 'center' }}>
                        <CircularProgress size={60} sx={{ color: '#4CAF50', mb: 2 }} />
                        <Typography variant="h6" color="text.secondary">
                            Đang tải sản phẩm...
                        </Typography>
                    </Box>
                </Box>
            </Container>
        );
    }

    // Show error state
    if (error && allProducts.length === 0) {
        return (
            <Container maxWidth="xl" sx={{ py: 4 }}>
                <Paper sx={{ p: 4, textAlign: 'center' }}>
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                    <Button
                        variant="contained"
                        startIcon={<Refresh />}
                        onClick={loadProducts}
                        sx={{ backgroundColor: '#4CAF50', '&:hover': { backgroundColor: '#45a049' } }}
                    >
                        Thử lại
                    </Button>
                </Paper>
            </Container>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 2 }}>
            {/* Breadcrumbs */}
            <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
                <Link color="inherit" href="/">Trang chủ</Link>
                <Typography color="text.primary">Sản phẩm</Typography>
            </Breadcrumbs>

            {/* Search and Filters Bar */}
            <Paper sx={{ p: 2, mb: 3, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <TextField
                    placeholder="Tìm kiếm sản phẩm..."
                    variant="outlined"
                    sx={{ flex: 1, minWidth: 300 }}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSearchSubmit();
                    }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search />
                            </InputAdornment>
                        )
                    }}
                />

                <Button
                    variant="outlined"
                    startIcon={<FilterList />}
                    onClick={() => setFilterDrawerOpen(true)}
                    sx={{ borderColor: '#4CAF50', color: '#4CAF50', height: '56px' }}
                >
                    Bộ lọc {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </Button>

                <FormControl sx={{ minWidth: 180 }}>
                    <InputLabel>Sắp xếp</InputLabel>
                    <Select
                        value={sortBy}
                        label="Sắp xếp"
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <MenuItem value="popular">Phổ biến nhất</MenuItem>
                        <MenuItem value="newest">Mới nhất</MenuItem>
                        <MenuItem value="price-low">Giá thấp đến cao</MenuItem>
                        <MenuItem value="price-high">Giá cao đến thấp</MenuItem>
                        <MenuItem value="rating">Đánh giá cao nhất</MenuItem>
                    </Select>
                </FormControl>

                <ToggleButtonGroup
                    value={viewMode}
                    exclusive
                    onChange={(e, newMode) => newMode && setViewMode(newMode)}
                    size="small"
                >
                    <ToggleButton value="grid"><GridView /></ToggleButton>
                    <ToggleButton value="list"><ViewList /></ToggleButton>
                </ToggleButtonGroup>

                <Button
                    variant="outlined"
                    startIcon={<Refresh />}
                    onClick={loadProducts}
                    disabled={loading}
                    sx={{ borderColor: '#4CAF50', color: '#4CAF50' }}
                >
                    {loading ? 'Đang tải...' : 'Làm mới'}
                </Button>

                {/* ✅ Cart Count Badge */}
                <IconButton 
                    onClick={() => navigate('/cart')}
                    sx={{ 
                        color: '#4CAF50',
                        border: '2px solid #4CAF50',
                        '&:hover': { backgroundColor: 'rgba(76, 175, 80, 0.1)' }
                    }}
                >
                    <Badge badgeContent={cartCount} color="error">
                        <ShoppingCart />
                    </Badge>
                </IconButton>
            </Paper>

            {/* Results count */}
            <Typography variant="h6" sx={{ mb: 2 }}>
                {loading ? 'Đang tải...' : `${filteredProducts.length} sản phẩm`}
            </Typography>

            {/* Active Filters */}
            <ActiveFilters
                activeFiltersCount={activeFiltersCount}
                selectedCategories={selectedCategories}
                categories={categories}
                priceRange={priceRange}
                selectedSizes={selectedSizes}
                selectedDifficulty={selectedDifficulty}
                selectedRating={selectedRating}
                inStock={inStock}
                handleCategoryChange={handleCategoryChange}
                setPriceRange={setPriceRange}
                setSelectedSizes={setSelectedSizes}
                setSelectedDifficulty={setSelectedDifficulty}
                setSelectedRating={setSelectedRating}
                setInStock={setInStock}
                clearAllFilters={clearAllFilters}
            />

            {/* Quick Category Filters */}
            <QuickCategoryFilters
                categories={categories}
                selectedCategories={selectedCategories}
                handleCategoryChange={handleCategoryChange}
            />

            {/* Products Grid/List */}
            <ProductsGrid
                currentProducts={currentProducts}
                viewMode={viewMode}
                ProductCard={(props) => (
                    <ProductCard
                        {...props}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                        // ✅ Pass handleAddToCart instead of old addToCart
                        addToCart={handleAddToCart}
                        // ✅ Pass loading state
                        addingToCart={addingToCart.has(props.product?.id)}
                        openDetail={openDetail}
                    />
                )}
            />

            {/* Pagination */}
            {totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <Pagination
                        count={totalPages}
                        page={currentPage}
                        onChange={(e, page) => setCurrentPage(page)}
                        color="primary"
                        size="large"
                        sx={{
                            '& .MuiPaginationItem-root': {
                                '&.Mui-selected': {
                                    backgroundColor: '#4CAF50',
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: '#45a049',
                                    }
                                }
                            }
                        }}
                    />
                </Box>
            )}

            {/* Filter Drawer */}
            <FilterDrawer
                filterDrawerOpen={filterDrawerOpen}
                setFilterDrawerOpen={setFilterDrawerOpen}
                categories={categories}
                selectedCategories={selectedCategories}
                handleCategoryChange={handleCategoryChange}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                selectedSizes={selectedSizes}
                setSelectedSizes={setSelectedSizes}
                selectedDifficulty={selectedDifficulty}
                setSelectedDifficulty={setSelectedDifficulty}
                selectedRating={selectedRating}
                setSelectedRating={setSelectedRating}
                inStock={inStock}
                setInStock={setInStock}
                clearAllFilters={clearAllFilters}
            />

            {/* Product Detail Dialog */}
            <ProductDetailDialog
                product={detailProduct}
                open={Boolean(detailProduct)}
                onClose={closeDetail}
                selectedQuantity={selectedQuantity}
                setSelectedQuantity={setSelectedQuantity}
                addToCart={addToCartFromDetail}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
            />

            {/* Chat FAB */}
            <Fab
                color="primary"
                sx={{
                    position: 'fixed',
                    bottom: 16,
                    right: 16,
                    bgcolor: '#4CAF50',
                    '&:hover': { bgcolor: '#45a049' }
                }}
            >
                <Chat />
            </Fab>

            {/* ✅ Snackbar for notifications */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.severity}
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default ProductsPage;
