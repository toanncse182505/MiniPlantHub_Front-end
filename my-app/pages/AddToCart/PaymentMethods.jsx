import React from 'react';
import { Paper, Typography, RadioGroup, FormControlLabel, Radio, Box } from '@mui/material';
import { Payment } from '@mui/icons-material';

const PaymentMethods = ({ activeStep, paymentMethod, setPaymentMethod, paymentMethods }) => (
    activeStep >= 1 && (
        <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                <Payment sx={{ mr: 1, color: '#4CAF50' }} />
                Phương thức thanh toán
            </Typography>
            <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                {paymentMethods.map((method) => (
                    <FormControlLabel
                        key={method.id}
                        value={method.id}
                        control={<Radio sx={{ color: '#4CAF50', '&.Mui-checked': { color: '#4CAF50' } }} />}
                        label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                {method.icon}
                                <Typography variant="body1">{method.name}</Typography>
                                {method.fee > 0 && (
                                    <Typography variant="body2" color="error">
                                        (+{method.fee.toLocaleString('vi-VN')}đ)
                                    </Typography>
                                )}
                            </Box>
                        }
                        sx={{ mb: 1, border: '1px solid #e0e0e0', borderRadius: 1, p: 1, m: 0 }}
                    />
                ))}
            </RadioGroup>
        </Paper>
    )
);

export default PaymentMethods; 