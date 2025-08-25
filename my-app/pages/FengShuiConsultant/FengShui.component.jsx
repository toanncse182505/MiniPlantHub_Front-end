import React, { useState } from 'react';
import {
    Box, Container, Typography, Grid, Card, CardContent, CardMedia, Button,
    TextField, RadioGroup, FormControlLabel, Radio, FormControl, FormLabel,
    Stepper, Step, StepLabel, StepContent, Paper, Chip, Avatar, Stack,
    LinearProgress, Alert, Dialog, DialogTitle, DialogContent, DialogActions,
    Accordion, AccordionSummary, AccordionDetails, Divider, IconButton, Snackbar, Badge, InputAdornment, Select, MenuItem
} from '@mui/material';
import {
    AutoAwesome, Pets, Home, Person, CalendarMonth, Place, Star,
    ExpandMore, CheckCircle, Lightbulb, WaterDrop, FilterVintage,
    Spa, Park, Close, Share, Favorite, FavoriteBorder, ShoppingCart, FilterList
} from '@mui/icons-material';

const FengShuiConsultant = () => {
    const [activeStep, setActiveStep] = useState(0);
    const [formData, setFormData] = useState({
        birthYear: '',
        gender: '',
        homeDirection: '',
        roomType: '',
        lightLevel: '',
        careLevel: '',
        budget: '',
        purpose: ''
    });
    const [results, setResults] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [selectedPlant, setSelectedPlant] = useState(null);
    const [favorites, setFavorites] = useState([]);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
    const [quickFilter, setQuickFilter] = useState({ price: '', care: '', light: '' });

    const zodiacElements = {
        'Kim': ['Canh', 'Tân'],
        'Mộc': ['Giáp', 'Ất'],
        'Thủy': ['Nhâm', 'Quý'],
        'Hỏa': ['Bính', 'Đinh'],
        'Thổ': ['Mậu', 'Kỷ']
    };

    const getZodiacElement = (year) => {
        const heavenlyStems = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
        const stemIndex = (year - 4) % 10;
        const stem = heavenlyStems[stemIndex];
        
        for (const [element, stems] of Object.entries(zodiacElements)) {
            if (stems.includes(stem)) return element;
        }
        return 'Thổ';
    };

    const plantDatabase = [
        {
            id: 1,
            name: 'Cây Kim Ngân',
            element: 'Kim',
            price: 280000,
            image: 'https://mowgarden.com/wp-content/uploads/2021/11/cay-kim-ngan-binh-1.jpg',
            description: 'Cây Kim Ngân mang ý nghĩa thu hút tài lộc, phù hợp với mệnh Kim',
            benefits: ['Thu hút tài lộc', 'Tăng vượng khí', 'Dễ chăm sóc'],
            placement: 'Đặt ở phía Tây hoặc Tây Bắc',
            care: 'Tưới 2-3 lần/tuần',
            compatibility: ['Kim', 'Thổ'],
            rating: 4.8,
            sold: 156
        },
        {
            id: 2,
            name: 'Cây Phát Tài',
            element: 'Mộc',
            price: 350000,
            image: 'https://monrovia.vn/wp-content/uploads/2023/02/ca%CC%81ch-cha%CC%86m-so%CC%81c-ca%CC%82y-pha%CC%81t-ta%CC%80i-de%CC%82%CC%89-trong-nha%CC%80.jpeg',
            description: 'Cây Phát Tài giúp gia tăng vận may và thịnh vượng',
            benefits: ['Phát tài phát lộc', 'Thanh lọc không khí', 'Mang lại may mắn'],
            placement: 'Đặt ở phía Đông hoặc Đông Nam',
            care: 'Tưới 3-4 lần/tuần',
            compatibility: ['Mộc', 'Thủy'],
            rating: 4.9,
            sold: 203
        },
        // {
        //     id: 3,
        //     name: 'Cây Trầu Bà Đế Vương',
        //     element: 'Thủy',
        //     price: 180000,
        //     image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop',
        //     description: 'Cây Trầu Bà giúp tăng cường năng lượng và sức khỏe',
        //     benefits: ['Tăng sức khỏe', 'Cải thiện không khí', 'Dễ trồng'],
        //     placement: 'Đặt ở phía Bắc',
        //     care: 'Tưới 2-3 lần/tuần',
        //     compatibility: ['Thủy', 'Mộc'],
        //     rating: 4.7,
        //     sold: 89
        // },
        {
            id: 4,
            name: 'Cây Lưỡi Hổ',
            element: 'Hỏa',
            price: 220000,
            image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop',
            description: 'Cây Lưỡi Hổ mang lại năng lượng tích cực và sự bảo vệ',
            benefits: ['Bảo vệ khỏi tà khí', 'Tăng năng lượng', 'Thanh lọc không khí'],
            placement: 'Đặt ở phía Nam',
            care: 'Tưới 1-2 lần/tuần',
            compatibility: ['Hỏa', 'Thổ'],
            rating: 4.6,
            sold: 134
        },
        // {
        //     id: 5,
        //     name: 'Sen Đá Echeveria',
        //     element: 'Thổ',
        //     price: 120000,
        //     image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
        //     description: 'Sen Đá mang lại sự ổn định và bình an',
        //     benefits: ['Ổn định tâm lý', 'Tăng sự kiên nhẫn', 'Dễ chăm sóc'],
        //     placement: 'Đặt ở trung tâm hoặc phía Tây Nam',
        //     care: 'Tưới 1 lần/tuần',
        //     compatibility: ['Thổ', 'Kim'],
        //     rating: 4.5,
        //     sold: 267
        // }
    ];

    const steps = [
        'Thông tin cá nhân',
        'Không gian sống',
        'Sở thích chăm sóc',
        'Kết quả tư vấn'
    ];

    const handleNext = () => {
        if (activeStep === steps.length - 2) {
            calculateResults();
        }
        setActiveStep(prev => prev + 1);
    };

    const handleBack = () => {
        setActiveStep(prev => prev - 1);
    };

    const calculateResults = () => {
        const userElement = getZodiacElement(parseInt(formData.birthYear));
        const compatiblePlants = plantDatabase.filter(plant => 
            plant.compatibility.includes(userElement)
        );
        
        const scoredPlants = compatiblePlants.map(plant => ({
            ...plant,
            compatibilityScore: calculateCompatibilityScore(plant, userElement)
        })).sort((a, b) => b.compatibilityScore - a.compatibilityScore);

        setResults(scoredPlants);
        setShowResults(true);
    };

    const calculateCompatibilityScore = (plant, userElement) => {
        let score = 0;
        if (plant.element === userElement) score += 50;
        if (plant.compatibility.includes(userElement)) score += 30;
        if (formData.careLevel === 'easy' && plant.care.includes('Dễ')) score += 20;
        return score;
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const toggleFavorite = (plantId) => {
        setFavorites(prev => prev.includes(plantId) ? prev.filter(id => id !== plantId) : [...prev, plantId]);
    };

    const handleAddToCart = (plant) => {
        setSnackbar({ open: true, message: `Đã thêm "${plant.name}" vào giỏ hàng!`, severity: 'success' });
    };

    const handleShare = (plant) => {
        navigator.clipboard.writeText(window.location.href + `#plant-${plant.id}`);
        setSnackbar({ open: true, message: 'Đã copy link sản phẩm!', severity: 'info' });
    };

    const handleQuickFilter = (field, value) => {
        setQuickFilter(prev => ({ ...prev, [field]: value }));
    };

    const filteredResults = results.filter(plant => {
        let ok = true;
        if (quickFilter.price) {
            if (quickFilter.price === 'low') ok = ok && plant.price < 200000;
            if (quickFilter.price === 'medium') ok = ok && plant.price >= 200000 && plant.price <= 500000;
            if (quickFilter.price === 'high') ok = ok && plant.price > 500000;
        }
        if (quickFilter.care) {
            ok = ok && plant.care.toLowerCase().includes(quickFilter.care);
        }
        if (quickFilter.light) {
            ok = ok && (plant.description.toLowerCase().includes(quickFilter.light) || plant.benefits.join(' ').toLowerCase().includes(quickFilter.light));
        }
        return ok;
    });

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: currentYear - 1949 }, (_, i) => (currentYear - i).toString());

    const StepContent1 = () => (
        <Box sx={{ py: 3 }}>
            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                        <FormLabel>Năm sinh</FormLabel>
                        <Select
                            value={formData.birthYear || currentYear.toString()}
                            onChange={e => handleInputChange('birthYear', e.target.value)}
                            displayEmpty
                        >
                            {years.map(year => (
                                <MenuItem key={year} value={year}>{year}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                    <FormControl component="fieldset" fullWidth>
                        <FormLabel component="legend">Giới tính</FormLabel>
                        <RadioGroup
                            value={formData.gender}
                            onChange={(e) => handleInputChange('gender', e.target.value)}
                        >
                            <FormControlLabel value="male" control={<Radio />} label="Nam" />
                            <FormControlLabel value="female" control={<Radio />} label="Nữ" />
                        </RadioGroup>
                    </FormControl>
                </Grid>
            </Grid>
        </Box>
    );

    const StepContent2 = () => (
        <Box sx={{ py: 3 }}>
            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <FormControl component="fieldset" fullWidth>
                        <FormLabel component="legend">Hướng nhà</FormLabel>
                        <RadioGroup
                            value={formData.homeDirection}
                            onChange={(e) => handleInputChange('homeDirection', e.target.value)}
                        >
                            {['Đông', 'Tây', 'Nam', 'Bắc', 'Đông Nam', 'Tây Nam', 'Đông Bắc', 'Tây Bắc'].map(dir => (
                                <FormControlLabel key={dir} value={dir} control={<Radio />} label={dir} />
                            ))}
                        </RadioGroup>
                    </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                    <FormControl component="fieldset" fullWidth>
                        <FormLabel component="legend">Loại không gian</FormLabel>
                        <RadioGroup
                            value={formData.roomType}
                            onChange={(e) => handleInputChange('roomType', e.target.value)}
                        >
                            <FormControlLabel value="living" control={<Radio />} label="Phòng khách" />
                            <FormControlLabel value="bedroom" control={<Radio />} label="Phòng ngủ" />
                            <FormControlLabel value="office" control={<Radio />} label="Văn phòng" />
                            <FormControlLabel value="kitchen" control={<Radio />} label="Bếp" />
                            <FormControlLabel value="balcony" control={<Radio />} label="Ban công" />
                        </RadioGroup>
                    </FormControl>
                </Grid>
            </Grid>
        </Box>
    );

    const StepContent3 = () => (
        <Box sx={{ py: 3 }}>
            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <FormControl component="fieldset" fullWidth>
                        <FormLabel component="legend">Mức độ ánh sáng</FormLabel>
                        <RadioGroup
                            value={formData.lightLevel}
                            onChange={(e) => handleInputChange('lightLevel', e.target.value)}
                        >
                            <FormControlLabel value="high" control={<Radio />} label="Nhiều ánh sáng" />
                            <FormControlLabel value="medium" control={<Radio />} label="Vừa phải" />
                            <FormControlLabel value="low" control={<Radio />} label="Ít ánh sáng" />
                        </RadioGroup>
                    </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                    <FormControl component="fieldset" fullWidth>
                        <FormLabel component="legend">Mức độ chăm sóc</FormLabel>
                        <RadioGroup
                            value={formData.careLevel}
                            onChange={(e) => handleInputChange('careLevel', e.target.value)}
                        >
                            <FormControlLabel value="easy" control={<Radio />} label="Dễ chăm sóc" />
                            <FormControlLabel value="medium" control={<Radio />} label="Trung bình" />
                            <FormControlLabel value="hard" control={<Radio />} label="Khó chăm sóc" />
                        </RadioGroup>
                    </FormControl>
                </Grid>
                <Grid item xs={12}>
                    <FormControl component="fieldset" fullWidth>
                        <FormLabel component="legend">Ngân sách</FormLabel>
                        <RadioGroup
                            value={formData.budget}
                            onChange={(e) => handleInputChange('budget', e.target.value)}
                        >
                            <FormControlLabel value="low" control={<Radio />} label="Dưới 200.000đ" />
                            <FormControlLabel value="medium" control={<Radio />} label="200.000 - 500.000đ" />
                            <FormControlLabel value="high" control={<Radio />} label="Trên 500.000đ" />
                        </RadioGroup>
                    </FormControl>
                </Grid>
            </Grid>
        </Box>
    );

    const ResultsContent = () => (
        <Box sx={{ py: 3 }}>
            {results.length > 0 && (
                <Box sx={{ mb: 4 }}>
                    <Alert severity="success" sx={{ mb: 3 }}>
                        <Typography variant="h6">
                            Mệnh của bạn: <strong>{getZodiacElement(parseInt(formData.birthYear))}</strong>
                        </Typography>
                        <Typography>
                            Chúng tôi đã tìm thấy <Badge color="success" badgeContent={filteredResults.length}>{results.length}</Badge> cây phù hợp với phong thủy của bạn!
                        </Typography>
                    </Alert>
                    
                    <Paper sx={{ p: 2, mb: 3, bgcolor: '#f7faf7', borderRadius: 2 }}>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
                            <FormControl size="small" sx={{ minWidth: 140 }}>
                                <Select
                                    value={quickFilter.price}
                                    displayEmpty
                                    onChange={e => handleQuickFilter('price', e.target.value)}
                                >
                                    <MenuItem value="">Tất cả giá</MenuItem>
                                    <MenuItem value="low">Dưới 200.000đ</MenuItem>
                                    <MenuItem value="medium">200.000 - 500.000đ</MenuItem>
                                    <MenuItem value="high">Trên 500.000đ</MenuItem>
                                </Select>
                            </FormControl>
                            <FormControl size="small" sx={{ minWidth: 140 }}>
                                <Select
                                    value={quickFilter.care}
                                    displayEmpty
                                    onChange={e => handleQuickFilter('care', e.target.value)}
                                >
                                    <MenuItem value="">Tất cả chăm sóc</MenuItem>
                                    <MenuItem value="dễ">Dễ chăm sóc</MenuItem>
                                    <MenuItem value="trung bình">Trung bình</MenuItem>
                                    <MenuItem value="khó">Khó chăm sóc</MenuItem>
                                </Select>
                            </FormControl>
                            <FormControl size="small" sx={{ minWidth: 140 }}>
                                <Select
                                    value={quickFilter.light}
                                    displayEmpty
                                    onChange={e => handleQuickFilter('light', e.target.value)}
                                >
                                    <MenuItem value="">Tất cả ánh sáng</MenuItem>
                                    <MenuItem value="nắng">Nhiều ánh sáng</MenuItem>
                                    <MenuItem value="vừa">Vừa phải</MenuItem>
                                    <MenuItem value="ít">Ít ánh sáng</MenuItem>
                                </Select>
                            </FormControl>
                            <Button startIcon={<FilterList />} onClick={() => setQuickFilter({ price: '', care: '', light: '' })}>
                                Xóa lọc
                            </Button>
                        </Stack>
                    </Paper>
                    <Grid container spacing={3}>
                        {filteredResults.map((plant, index) => (
                            <Grid item xs={12} sm={6} md={4} key={plant.id}>
                                <Card sx={{
                                    height: '100%',
                                    border: index === 0 ? '2px solid #4CAF50' : '1px solid #e0e0e0',
                                    position: 'relative',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: 4
                                    },
                                    transition: 'all 0.3s ease',
                                    borderRadius: 3
                                }}>
                                    {index === 0 && (
                                        <Chip
                                            label="Phù hợp nhất"
                                            color="success"
                                            sx={{ position: 'absolute', top: 10, right: 10, zIndex: 1 }}
                                        />
                                    )}
                                    <CardMedia
                                        component="img"
                                        height="180"
                                        image={plant.image}
                                        alt={plant.name}
                                        sx={{ borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
                                    />
                                    <CardContent>
                                        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                                            <Typography variant="h6" fontWeight="bold" sx={{ flexGrow: 1 }}>
                                                {plant.name}
                                            </Typography>
                                            <IconButton onClick={() => toggleFavorite(plant.id)} color={favorites.includes(plant.id) ? 'error' : 'default'}>
                                                {favorites.includes(plant.id) ? <Favorite /> : <FavoriteBorder />}
                                            </IconButton>
                                        </Stack>
                                        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                                            <Chip label={plant.element} size="small" color="primary" />
                                            <Typography variant="body2" color="text.secondary">
                                                {plant.sold} đã bán
                                            </Typography>
                                        </Stack>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                            {plant.description}
                                        </Typography>
                                        <Typography variant="h6" color="success.main" fontWeight="bold">
                                            {plant.price.toLocaleString('vi-VN')}đ
                                        </Typography>
                                        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                onClick={() => setSelectedPlant(plant)}
                                            >
                                                Xem chi tiết
                                            </Button>
                                            <Button
                                                variant="contained"
                                                size="small"
                                                startIcon={<ShoppingCart />}
                                                sx={{ bgcolor: '#4CAF50' }}
                                                onClick={() => handleAddToCart(plant)}
                                            >
                                                Thêm vào giỏ
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                startIcon={<Share />}
                                                onClick={() => handleShare(plant)}
                                            >
                                                Chia sẻ
                                            </Button>
                                        </Stack>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}
        </Box>
    );

    const isStepComplete = (step) => {
        switch(step) {
            case 0: return formData.birthYear && formData.gender;
            case 1: return formData.homeDirection && formData.roomType;
            case 2: return formData.lightLevel && formData.careLevel && formData.budget;
            default: return false;
        }
    };

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'rgba(76, 175, 80, 0.02)' }}>
            {/* Header */}
            <Box sx={{
                background: 'linear-gradient(135deg, #4CAF50 0%, #8BC34A 100%)',
                color: 'white',
                py: 6,
                textAlign: 'center',
                borderBottomLeftRadius: { xs: 0, md: 60 },
                borderBottomRightRadius: { xs: 0, md: 60 },
                boxShadow: 3
            }}>
                <Container maxWidth="lg">
                    <AutoAwesome sx={{ fontSize: '3rem', mb: 2 }} />
                    <Typography variant="h3" fontWeight="bold" gutterBottom>
                        Tư Vấn Phong Thủy Cây Cảnh
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.9 }}>
                        Tìm cây phù hợp với mệnh và không gian sống của bạn
                    </Typography>
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ py: 4 }}>
                {/* Progress */}
                <Box sx={{ mb: 4 }}>
                    <Stepper activeStep={activeStep} orientation="horizontal" sx={{ bgcolor: '#f7faf7', borderRadius: 2, p: 2 }}>
                        {steps.map((label, index) => (
                            <Step key={label} completed={isStepComplete(index)}>
                                <StepLabel>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </Box>

                {/* Main Content */}
                <Paper sx={{ p: { xs: 2, md: 4 }, borderRadius: 3, boxShadow: 2 }}>
                    {activeStep === 0 && <StepContent1 />}
                    {activeStep === 1 && <StepContent2 />}
                    {activeStep === 2 && <StepContent3 />}
                    {activeStep === 3 && <ResultsContent />}
                    
                    {/* Navigation */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                        <Button
                            disabled={activeStep === 0}
                            onClick={handleBack}
                            variant="outlined"
                        >
                            Quay lại
                        </Button>
                        {activeStep < steps.length - 1 && (
                            <Button
                                variant="contained"
                                onClick={handleNext}
                                disabled={!isStepComplete(activeStep)}
                                sx={{ bgcolor: '#4CAF50' }}
                            >
                                {activeStep === steps.length - 2 ? 'Tư vấn ngay' : 'Tiếp tục'}
                            </Button>
                        )}
                    </Box>
                </Paper>

                {/* FAQ Section */}
                <Box sx={{ mt: 6, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Typography variant="h4" textAlign="center" fontWeight="bold" gutterBottom>
                        Câu Hỏi Thường Gặp
                    </Typography>
                    <Box sx={{ width: '100%', maxWidth: 700, mx: 'auto', mt: 2 }}>
                        {[
                            {
                                question: "Làm sao để xác định mệnh của tôi?",
                                answer: "Mệnh được xác định dựa trên năm sinh theo âm lịch và can chi. Hệ thống sẽ tự động tính toán cho bạn."
                            },
                            {
                                question: "Tôi có thể đặt cây ở vị trí nào?",
                                answer: "Mỗi loại cây có hướng phù hợp khác nhau. Chúng tôi sẽ tư vấn chi tiết vị trí đặt cây tốt nhất."
                            },
                            {
                                question: "Cây không phù hợp với mệnh có sao không?",
                                answer: "Không có vấn đề gì nghiêm trọng, nhưng cây phù hợp với mệnh sẽ mang lại năng lượng tích cực hơn."
                            }
                        ].map((faq, index) => (
                            <Accordion
                                key={index}
                                sx={{
                                    mb: 2,
                                    borderRadius: 2,
                                    boxShadow: 1,
                                    '&:before': { display: 'none' },
                                    overflow: 'hidden',
                                }}
                            >
                                <AccordionSummary expandIcon={<ExpandMore />}>
                                    <Typography fontWeight="bold">{faq.question}</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography>{faq.answer}</Typography>
                                </AccordionDetails>
                            </Accordion>
                        ))}
                    </Box>
                </Box>
            </Container>

            {/* Plant Detail Dialog */}
            <Dialog
                open={!!selectedPlant}
                onClose={() => setSelectedPlant(null)}
                maxWidth="md"
                fullWidth
            >
                {selectedPlant && (
                    <>
                        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h5" fontWeight="bold">
                                {selectedPlant.name}
                            </Typography>
                            <IconButton onClick={() => setSelectedPlant(null)}>
                                <Close />
                            </IconButton>
                        </DialogTitle>
                        <DialogContent>
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6}>
                                    <Box
                                        component="img"
                                        src={selectedPlant.image}
                                        alt={selectedPlant.name}
                                        sx={{ width: '100%', borderRadius: 2 }}
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Stack spacing={2}>
                                        <Chip label={selectedPlant.element} color="primary" sx={{ alignSelf: 'flex-start' }} />
                                        <Typography variant="body1">
                                            {selectedPlant.description}
                                        </Typography>
                                        <Typography variant="h5" color="success.main" fontWeight="bold">
                                            {selectedPlant.price.toLocaleString('vi-VN')}đ
                                        </Typography>
                                        <Divider />
                                        <Typography variant="h6" fontWeight="bold">Lợi ích:</Typography>
                                        <Stack direction="row" spacing={1} flexWrap="wrap">
                                            {selectedPlant.benefits.map((benefit, index) => (
                                                <Chip key={index} label={benefit} size="small" variant="outlined" />
                                            ))}
                                        </Stack>
                                        <Typography variant="h6" fontWeight="bold">Vị trí đặt:</Typography>
                                        <Typography>{selectedPlant.placement}</Typography>
                                        <Typography variant="h6" fontWeight="bold">Cách chăm sóc:</Typography>
                                        <Typography>{selectedPlant.care}</Typography>
                                    </Stack>
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button startIcon={favorites.includes(selectedPlant.id) ? <Favorite /> : <FavoriteBorder />} variant="outlined" color={favorites.includes(selectedPlant.id) ? 'error' : 'primary'} onClick={() => toggleFavorite(selectedPlant.id)}>
                                {favorites.includes(selectedPlant.id) ? 'Đã yêu thích' : 'Yêu thích'}
                            </Button>
                            <Button startIcon={<Share />} variant="outlined" onClick={() => handleShare(selectedPlant)}>
                                Chia sẻ
                            </Button>
                            <Button 
                                startIcon={<ShoppingCart />} 
                                variant="contained"
                                sx={{ bgcolor: '#4CAF50' }}
                                onClick={() => handleAddToCart(selectedPlant)}
                            >
                                Thêm vào giỏ
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>
            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={2500}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                message={snackbar.message}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            />
        </Box>
    );
};

export default FengShuiConsultant;