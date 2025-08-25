// Get auth data from storage
export const getAuthData = () => {
    const data = localStorage.getItem('authUser') || sessionStorage.getItem('authUser');
    return data ? JSON.parse(data) : null;
};

// Get just the token
export const getToken = () => {
    const authData = getAuthData();
    return authData?.token || localStorage.getItem('jwt_token') || sessionStorage.getItem('jwt_token');
};

// Get just the sessionId
export const getSessionId = () => {
    const authData = getAuthData();
    return authData?.sessionId || localStorage.getItem('session_id') || sessionStorage.getItem('session_id');
};

// Get user ID
export const getUserId = () => {
    const authData = getAuthData();
    return authData?.userId || localStorage.getItem('user_id') || sessionStorage.getItem('user_id');
};

// Check if user is logged in
export const isAuthenticated = () => {
    const token = getToken();
    const authData = getAuthData();
    
    if (!token || !authData) return false;
    
    // Check if token is expired
    const loginTime = new Date(authData.loginTime);
    const expiresIn = authData.expiresIn || 86400; // 24 hours default
    const expiryTime = new Date(loginTime.getTime() + expiresIn * 1000);
    
    return new Date() < expiryTime;
};

// Logout function
export const logout = () => {
    localStorage.removeItem('authUser');
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('session_id');
    localStorage.removeItem('user_id');
    
    sessionStorage.removeItem('authUser');
    sessionStorage.removeItem('jwt_token');
    sessionStorage.removeItem('session_id');
    sessionStorage.removeItem('user_id');
};

// API call with auth headers
export const apiCallWithAuth = async (url, options = {}) => {
    const token = getToken();
    const sessionId = getSessionId();
    
    if (!token) {
        throw new Error('Không tìm thấy token xác thực');
    }
    
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(sessionId && { 'X-Session-Id': sessionId }),
        ...options.headers
    };
    
    return fetch(url, {
        ...options,
        headers
    });
};
