import React from 'react';
import { Paper, Typography, RadioGroup, FormControlLabel, Radio, Box } from '@mui/material';
import { LocalShipping, Schedule } from '@mui/icons-material';

const DeliveryOptions = ({ activeStep, deliveryOption, setDeliveryOption, deliveryOptions }) => (
    activeStep >= 1 && (
        <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                <LocalShipping sx={{ mr: 1, color: '#4CAF50' }} />
                Phương thức giao hàng
            </Typography>
            <RadioGroup value={deliveryOption} onChange={(e) => setDeliveryOption(e.target.value)}>
                {deliveryOptions.map((option) => (
                    <FormControlLabel
                        key={option.id}
                        value={option.id}
                        control={<Radio sx={{ color: '#4CAF50', '&.Mui-checked': { color: '#4CAF50' } }} />}
                        label={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                                <Box>
                                    <Typography variant="body1">{option.name}</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        <Schedule sx={{ fontSize: 14, mr: 0.5 }} />
                                        {option.time}
                                    </Typography>
                                </Box>
                                <Typography variant="body1" color="success.main" sx={{ fontWeight: 'bold' }}>
                                    {option.fee.toLocaleString('vi-VN')}đ
                                </Typography>
                            </Box>
                        }
                        sx={{ mb: 1, border: '1px solid #e0e0e0', borderRadius: 1, p: 1, m: 0 }}
                    />
                ))}
            </RadioGroup>
        </Paper>
    )
);

export default DeliveryOptions; 