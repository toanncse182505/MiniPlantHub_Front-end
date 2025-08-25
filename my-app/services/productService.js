// Get auth data (optional for public products)
export const getAuthData = () => {
    const data = localStorage.getItem('authUser') || sessionStorage.getItem('authUser');
    return data ? JSON.parse(data) : null;
};

// Fetch all products with filters
export const fetchProducts = async (filters = {}) => {
    try {
        const queryParams = new URLSearchParams();
        
        // Add filters to query params
        if (filters.search) queryParams.append('search', filters.search);
        if (filters.category) queryParams.append('categoryId', filters.category);
        if (filters.minPrice) queryParams.append('minPrice', filters.minPrice);
        if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice);
        if (filters.isActive !== undefined) queryParams.append('isActive', filters.isActive);
        if (filters.pageNumber) queryParams.append('pageNumber', filters.pageNumber);
        if (filters.pageSize) queryParams.append('pageSize', filters.pageSize);

        const url = `http://localhost:5055/api/Products${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
        
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Không thể tải danh sách sản phẩm');
        }

        const result = await response.json();
        
        // ← QUAN TRỌNG: Extract data array từ response
        const products = result.data || [];
        
        return {
            products: products,
            pagination: result.pagination,
            filters: result.filters
        };
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
    }
};

// Fetch product by ID
export const fetchProductById = async (productId) => {
    try {
        const response = await fetch(`http://localhost:5055/api/Products/${productId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Không thể tải thông tin sản phẩm');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching product:', error);
        throw error;
    }
};

// Fetch products by category
export const fetchProductsByCategory = async (categoryId) => {
    try {
        const response = await fetch(`http://localhost:5055/api/Products/category/${categoryId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Không thể tải sản phẩm theo danh mục');
        }

        const data = await response.json();
        return Array.isArray(data) ? data : [data];
    } catch (error) {
        console.error('Error fetching products by category:', error);
        throw error;
    }
};

// Transform backend product data to frontend format
export const transformProductData = (backendProduct) => {
    if (!backendProduct) {
        console.warn('Received null or undefined backendProduct');
        return null;
    }

    return {
        id: backendProduct.id,
        name: backendProduct.name || 'Unknown Product',
        sku: backendProduct.sku || '',
        price: backendProduct.salePrice || backendProduct.price || 0,
        originalPrice: backendProduct.salePrice ? backendProduct.price : null,
        img: backendProduct.primaryImage || 'https://via.placeholder.com/300x300?text=No+Image',
        rating: 4.5, // Default rating
        sold: Math.floor(Math.random() * 200) + 10, // Mock sold count
        category: mapCategoryNameToId(backendProduct.categoryName),
        subCategory: backendProduct.subCategory || '',
        size: 'medium', // Default
        difficulty: 'easy', // Default  
        stock: backendProduct.stockQuantity || 0,
        discount: backendProduct.salePrice ? 
            Math.round(((backendProduct.price - backendProduct.salePrice) / backendProduct.price) * 100) : null,
        description: backendProduct.description || 'Chưa có mô tả sản phẩm.',
        isActive: backendProduct.isActive !== false, // Default true if not specified
        isFeatured: backendProduct.isFeatured || false,
        createdDate: backendProduct.createdDate,
        categoryName: backendProduct.categoryName
    };
};

// Map backend category ID to frontend category
const mapBackendCategory = (categoryId) => {
    const categoryMap = {
        1: 'indoor',
        2: 'outdoor', 
        3: 'succulent',
        4: 'aquatic',
        5: 'accessories'
    };
    return categoryMap[categoryId] || 'indoor';
};

// Map frontend category to backend category ID
const mapCategoryNameToId = (categoryName) => {
    const categoryMap = {
        'Sen đá': 'succulent',
        'Cây cảnh': 'indoor',
        'Cây ngoài trời': 'outdoor', 
        'Cây thủy sinh': 'aquatic',
        'Phụ kiện': 'accessories'
    };
    return categoryMap[categoryName] || 'indoor';
};

// Map frontend category to backend category name
export const mapFrontendCategory = (category) => {
    const categoryMap = {
        'indoor': 'Cây cảnh',
        'outdoor': 'Cây ngoài trời',
        'succulent': 'Sen đá',
        'aquatic': 'Cây thủy sinh',
        'accessories': 'Phụ kiện'
    };
    return categoryMap[category] || null;
};


