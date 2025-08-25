import React from 'react';
import {
    Box, Typography, Grid, Card, CardContent, TextField,
    RadioGroup, FormControlLabel, Radio, FormGroup, Checkbox,
    Divider, Alert, Chip
} from '@mui/material';
import {
    Person, Phone, LocationOn, Email, Payment,
    CreditCard, AccountBalance, Smartphone
} from '@mui/icons-material';

const ShippingPaymentStep = ({
    shippingInfo,
    setShippingInfo,
    paymentMethod,
    setPaymentMethod,
    customerNotes,
    setCustomerNotes,
    agreeToTerms,
    setAgreeToTerms,
    orderTotals
}) => {

    const handleShippingChange = (field) => (event) => {
        setShippingInfo({
            ...shippingInfo,
            [field]: event.target.value
        });
    };

    const vietnamCities = [
        'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng',
        'Cần Thơ', 'Biên Hòa', 'Huế', 'Nha Trang', 'Buôn Ma Thuột',
        'Vũng Tàu', 'Phan Thiết', 'Long Xuyên', 'Pleiku', 'Mỹ Tho'
    ];

    const paymentMethods = [
        {
            value: 'cod',
            label: 'Thanh toán khi nhận hàng (COD)',
            description: 'Thanh toán bằng tiền mặt khi nhận hàng',
            icon: <Payment />,
            fee: 0
        },
        {
            value: 'banking',
            label: 'Chuyển khoản ngân hàng',
            description: 'Chuyển khoản qua tài khoản ngân hàng',
            icon: <AccountBalance />,
            fee: 0
        },
        {
            value: 'momo',
            label: 'Ví điện tử MoMo',
            description: 'Thanh toán qua ví MoMo',
            icon: <Smartphone />,
            fee: 0
        },
        {
            value: 'credit',
            label: 'Thẻ tín dụng/ghi nợ',
            description: 'Visa, Mastercard, JCB',
            icon: <CreditCard />,
            fee: 0
        }
    ];

    return (
        <Box>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                Thông tin giao hàng & Thanh toán
            </Typography>

            <Grid container spacing={3}>
                {/* Shipping Information */}
                <Grid item xs={12} md={7}>
                    <Card sx={{ mb: 3 }}>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <LocationOn color="primary" />
                                Thông tin giao hàng
                            </Typography>

                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Họ và tên"
                                        value={shippingInfo.fullName}
                                        onChange={handleShippingChange('fullName')}
                                        required
                                        InputProps={{
                                            startAdornment: <Person sx={{ mr: 1, color: 'action.active' }} />
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Số điện thoại"
                                        value={shippingInfo.phone}
                                        onChange={handleShippingChange('phone')}
                                        required
                                        InputProps={{
                                            startAdornment: <Phone sx={{ mr: 1, color: 'action.active' }} />
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Email (tùy chọn)"
                                        type="email"
                                        value={shippingInfo.email}
                                        onChange={handleShippingChange('email')}
                                        InputProps={{
                                            startAdornment: <Email sx={{ mr: 1, color: 'action.active' }} />
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Địa chỉ cụ thể"
                                        value={shippingInfo.address}
                                        onChange={handleShippingChange('address')}
                                        required
                                        multiline
                                        rows={2}
                                        placeholder="Số nhà, tên đường..."
                                    />
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                    <TextField
                                        fullWidth
                                        select
                                        label="Tỉnh/Thành phố"
                                        value={shippingInfo.city}
                                        onChange={handleShippingChange('city')}
                                        required
                                        SelectProps={{ native: true }}
                                    >
                                        <option value="">Chọn tỉnh/thành phố</option>
                                        {vietnamCities.map((city) => (
                                            <option key={city} value={city}>
                                                {city}
                                            </option>
                                        ))}
                                    </TextField>
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                    <TextField
                                        fullWidth
                                        label="Quận/Huyện"
                                        value={shippingInfo.district}
                                        onChange={handleShippingChange('district')}
                                        required
                                        placeholder="Nhập quận/huyện"
                                    />
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                    <TextField
                                        fullWidth
                                        label="Phường/Xã"
                                        value={shippingInfo.ward}
                                        onChange={handleShippingChange('ward')}
                                        placeholder="Nhập phường/xã"
                                    />
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Payment Method */}
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Payment color="primary" />
                                Phương thức thanh toán
                            </Typography>

                            <RadioGroup
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            >
                                {paymentMethods.map((method) => (
                                    <Card
                                        key={method.value}
                                        sx={{
                                            mb: 1,
                                            border: paymentMethod === method.value ? '2px solid #4CAF50' : '1px solid #e0e0e0',
                                            cursor: 'pointer'
                                        }}
                                        onClick={() => setPaymentMethod(method.value)}
                                    >
                                        <CardContent sx={{ py: 2 }}>
                                            <FormControlLabel
                                                value={method.value}
                                                control={<Radio />}
                                                label={
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                        {method.icon}
                                                        <Box>
                                                            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                                                {method.label}
                                                            </Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                {method.description}
                                                            </Typography>
                                                        </Box>
                                                        {method.fee === 0 && (
                                                            <Chip
                                                                label="Miễn phí"
                                                                size="small"
                                                                color="success"
                                                                sx={{ ml: 'auto' }}
                                                            />
                                                        )}
                                                    </Box>
                                                }
                                                sx={{ m: 0, width: '100%' }}
                                            />
                                        </CardContent>
                                    </Card>
                                ))}
                            </RadioGroup>

                            {/* Payment Instructions */}
                            {paymentMethod === 'banking' && (
                                <Alert severity="info" sx={{ mt: 2 }}>
                                    <Typography variant="subtitle2" gutterBottom>
                                        Thông tin chuyển khoản:
                                    </Typography>
                                    <Typography variant="body2">
                                        Ngân hàng: Vietcombank<br/>
                                        Số TK: 1234567890<br/>
                                        Chủ TK: MINI PLANT HUB<br/>
                                        Nội dung: Đơn hàng + Số điện thoại
                                    </Typography>
                                </Alert>
                            )}

                            {/* Order Notes */}
                            <TextField
                                fullWidth
                                label="Ghi chú đơn hàng (tùy chọn)"
                                multiline
                                rows={3}
                                value={customerNotes}
                                onChange={(e) => setCustomerNotes(e.target.value)}
                                placeholder="Thời gian giao hàng, yêu cầu đặc biệt..."
                                sx={{ mt: 2 }}
                            />

                            {/* Terms Agreement */}
                            <FormGroup sx={{ mt: 2 }}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={agreeToTerms}
                                            onChange={(e) => setAgreeToTerms(e.target.checked)}
                                            required
                                        />
                                    }
                                    label={
                                        <Typography variant="body2">
                                            Tôi đồng ý với{' '}
                                            <Typography component="span" sx={{ color: '#4CAF50', cursor: 'pointer' }}>
                                                Điều khoản sử dụng
                                            </Typography>{' '}
                                            và{' '}
                                            <Typography component="span" sx={{ color: '#4CAF50', cursor: 'pointer' }}>
                                                Chính sách bảo mật
                                            </Typography>
                                        </Typography>
                                    }
                                />
                            </FormGroup>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Order Summary */}
                <Grid item xs={12} md={5}>
                    <Card sx={{ position: 'sticky', top: 20 }}>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                Tóm tắt đơn hàng
                            </Typography>

                            <Box sx={{ mb: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography>Tạm tính:</Typography>
                                    <Typography>{orderTotals.subtotal.toLocaleString('vi-VN')}đ</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography>Phí vận chuyển:</Typography>
                                    <Typography>
                                        {orderTotals.shippingFee === 0 ? 'Miễn phí' : 
                                         `${orderTotals.shippingFee.toLocaleString('vi-VN')}đ`}
                                    </Typography>
                                </Box>

                                {orderTotals.discount > 0 && (
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography>Giảm giá:</Typography>
                                        <Typography color="success.main">
                                            -{orderTotals.discount.toLocaleString('vi-VN')}đ
                                        </Typography>
                                    </Box>
                                )}
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                    Tổng cộng:
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                                    {orderTotals.total.toLocaleString('vi-VN')}đ
                                </Typography>
                            </Box>

                            {/* Shipping Info */}
                            <Alert severity="info" sx={{ mt: 2 }}>
                                <Typography variant="body2">
                                    🚚 Giao hàng trong 2-3 ngày làm việc<br/>
                                    📞 Hỗ trợ 24/7: 1900-xxxx<br/>
                                    🔒 Thanh toán an toàn & bảo mật
                                </Typography>
                            </Alert>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ShippingPaymentStep;
