import React from 'react';
import { Paper, Typography, RadioGroup, FormControlLabel, Radio, Box, Chip, Button } from '@mui/material';
import { LocationOn } from '@mui/icons-material';

const AddressSelector = ({ activeStep, selectedAddress, setSelectedAddress, addresses }) => (
    activeStep >= 1 && (
        <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                <LocationOn sx={{ mr: 1, color: '#4CAF50' }} />
                Địa chỉ giao hàng
            </Typography>
            <RadioGroup value={selectedAddress} onChange={(e) => setSelectedAddress(parseInt(e.target.value))}>
                {addresses.map((address) => (
                    <FormControlLabel
                        key={address.id}
                        value={address.id}
                        control={<Radio sx={{ color: '#4CAF50', '&.Mui-checked': { color: '#4CAF50' } }} />}
                        label={
                            <Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                        {address.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {address.phone}
                                    </Typography>
                                    {address.isDefault && <Chip label="Mặc định" size="small" color="success" />}
                                </Box>
                                <Typography variant="body2" color="text.secondary">
                                    {address.address}
                                </Typography>
                            </Box>
                        }
                        sx={{ mb: 1, border: '1px solid #e0e0e0', borderRadius: 1, p: 1, m: 0 }}
                    />
                ))}
            </RadioGroup>
            <Button variant="outlined" sx={{ mt: 2, borderColor: '#4CAF50', color: '#4CAF50' }}>
                + Thêm địa chỉ mới
            </Button>
        </Paper>
    )
);

export default AddressSelector; 