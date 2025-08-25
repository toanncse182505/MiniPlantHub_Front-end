import React, { useState } from 'react';
import { Container, Box, TextField, Button, Typography, Paper, Stack, InputAdornment, IconButton, FormControlLabel, Checkbox } from '@mui/material';
import { Person, Visibility, VisibilityOff, Lock } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [errors, setErrors] = useState({ username: '', password: '' });
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const validate = () => {
        const newErrors = { username: '', password: '' };
        if (!username.trim()) newErrors.username = 'Vui lòng nhập tên đăng nhập hoặc email';
        if (!password) newErrors.password = 'Vui lòng nhập mật khẩu';
        setErrors(newErrors);
        return !newErrors.username && !newErrors.password;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');
        
        if (!validate()) return;
        
        setLoading(true);

        try {
            // Call Backend Login API
            const response = await fetch('http://localhost:5055/api/Auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    usernameOrEmail: username,
                    password: password
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Đăng nhập thất bại');
            }

            const data = await response.json();
            
            // Prepare auth data to store
            const authData = {
                username: username,
                token: data.token,
                tokenType: data.tokenType || 'Bearer',
                sessionId: data.user.sessionId,
                userId: data.user.id,
                fullName: data.user.fullName,
                email: data.user.email,
                phoneNumber: data.user.phoneNumber,
                loginTime: new Date().toISOString(),
                expiresIn: data.expiresIn || 86400
            };

            // Store in localStorage or sessionStorage based on "Remember Me"
            const storage = rememberMe ? localStorage : sessionStorage;
            storage.setItem('authUser', JSON.stringify(authData));

            // Optional: Also store just the token and sessionId separately for easier access
            storage.setItem('jwt_token', data.token);
            storage.setItem('session_id', data.user.sessionId);
            storage.setItem('user_id', data.user.id.toString());

            // Update auth context
            login(authData);

            console.log('Login successful:', authData);

            // Navigate to home page
            navigate('/', { replace: true });

        } catch (error) {
            console.error('Login error:', error);
            setApiError(error.message || 'Có lỗi xảy ra khi đăng nhập');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ py: 8 }}>
            <Paper elevation={6} sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}>
                <Stack spacing={2} sx={{ mb: 2, textAlign: 'center' }}>
                    <Typography variant="h4" fontWeight={700} sx={{ color: '#2E7D32' }}>
                        Đăng Nhập
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Chào mừng bạn trở lại Mini Plant Hub
                    </Typography>
                </Stack>

                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <Stack spacing={2.5}>
                        <TextField
                            label="Tên đăng nhập hoặc Email"
                            fullWidth
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            error={Boolean(errors.username)}
                            helperText={errors.username}
                            disabled={loading}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Person />
                                    </InputAdornment>
                                )
                            }}
                        />

                        <TextField
                            label="Mật khẩu"
                            type={showPassword ? 'text' : 'password'}
                            fullWidth
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            error={Boolean(errors.password)}
                            helperText={errors.password}
                            disabled={loading}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton 
                                            aria-label="toggle password visibility" 
                                            onClick={() => setShowPassword(!showPassword)} 
                                            edge="end"
                                            disabled={loading}
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />

                        <FormControlLabel
                            control={
                                <Checkbox 
                                    checked={rememberMe} 
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    disabled={loading}
                                />
                            }
                            label="Ghi nhớ đăng nhập"
                        />

                        {apiError && (
                            <Typography color="error" variant="body2" sx={{ textAlign: 'center' }}>
                                {apiError}
                            </Typography>
                        )}

                        <Button 
                            type="submit" 
                            variant="contained" 
                            size="large" 
                            disabled={loading}
                            sx={{ 
                                bgcolor: '#4CAF50', 
                                '&:hover': { bgcolor: '#388E3C' },
                                '&:disabled': { bgcolor: '#CCCCCC' }
                            }}
                        >
                            {loading ? 'Đang đăng nhập...' : 'Đăng Nhập'}
                        </Button>

                        <Button 
                            variant="text" 
                            onClick={() => navigate('/')} 
                            sx={{ color: '#2E7D32' }}
                            disabled={loading}
                        >
                            Quay lại Trang chủ
                        </Button>
                    </Stack>
                </Box>
            </Paper>
        </Container>
    );
}

export default Login;
