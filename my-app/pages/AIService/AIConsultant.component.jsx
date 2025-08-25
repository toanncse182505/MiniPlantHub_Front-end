import React, { useState, useRef, useEffect } from 'react';
import {
    Box, Container, Typography, Card, CardContent, Button, TextField, 
    Avatar, Paper, Grid, Stack, Chip, IconButton, Divider, Tab, Tabs,
    Dialog, DialogTitle, DialogContent, DialogActions, Alert, Badge,
    LinearProgress, Fab, Tooltip, InputAdornment, Select, MenuItem,
    FormControl, InputLabel, Switch, FormControlLabel, Accordion,
    AccordionSummary, AccordionDetails, List, ListItem, ListItemIcon,
    ListItemText, CircularProgress, useTheme
} from '@mui/material';
import {
    SmartToy, Send, CameraAlt, Mic, MicOff, VolumeUp, VolumeOff,
    PhotoCamera, Upload, Download, Share, BookmarkBorder, Bookmark,
    LocalHospital, Psychology, Spa, EmojiObjects, Opacity, Brightness5,
    Thermostat, Schedule, ExpandMore, CheckCircle, Warning, Error,
    Info, Star, StarBorder, Timeline, Assessment, TrendingUp,
    Lightbulb, Search, FilterList, History, Settings, Help
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const AIConsultantPage = () => {
    const theme = useTheme();
    const [activeTab, setActiveTab] = useState(0);
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'ai',
            content: 'Xin chào! Tôi là AI Plant Expert của Mini Plant Hub. Tôi có thể giúp bạn tư vấn về chăm sóc cây cảnh, chuẩn đoán bệnh, và đưa ra lời khuyên chuyên nghiệp. Bạn cần hỗ trợ gì hôm nay?',
            timestamp: new Date(),
            suggestions: ['Chuẩn đoán bệnh cây', 'Tư vấn chăm sóc', 'Chọn cây phù hợp', 'Hỏi về phân bón']
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [diagnosisResult, setDiagnosisResult] = useState(null);
    const [savedConsultations, setSavedConsultations] = useState([]);
    const [plantProfile, setPlantProfile] = useState(null);
    const [showImageDialog, setShowImageDialog] = useState(false);
    const [analysisProgress, setAnalysisProgress] = useState(0);
    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    // Mock data for plant profiles
    const plantProfiles = [
        {
            id: 1,
            name: 'Cây Trầu Bà Đế Vương',
            scientificName: 'Epipremnum aureum',
            difficulty: 'Dễ',
            light: 'Ánh sáng gián tiếp',
            water: '1-2 lần/tuần',
            humidity: '40-60%',
            temperature: '18-24°C',
            commonIssues: ['Lá vàng', 'Thối rễ', 'Sâu bệnh'],
            careScore: 85
        },
        {
            id: 2,
            name: 'Sen Đá Echeveria',
            scientificName: 'Echeveria elegans',
            difficulty: 'Rất dễ',
            light: 'Ánh sáng trực tiếp',
            water: '1 lần/2 tuần',
            humidity: '30-50%',
            temperature: '15-25°C',
            commonIssues: ['Úng thủy', 'Thiếu ánh sáng', 'Sâu rệp'],
            careScore: 95
        }
    ];

    // Mock diagnosis results
    const mockDiagnosis = {
        disease: 'Bệnh thối rễ',
        confidence: 87,
        severity: 'Trung bình',
        symptoms: ['Lá vàng', 'Rễ đen', 'Đất ướt'],
        causes: ['Tưới nước quá nhiều', 'Dẫn nước kém', 'Nấm bệnh'],
        treatment: [
            'Ngừng tưới nước ngay lập tức',
            'Cắt bỏ rễ thối và lá vàng',
            'Thay đất mới, thoát nước tốt',
            'Phun thuốc diệt nấm'
        ],
        prevention: [
            'Tưới nước đúng lượng',
            'Đảm bảo dẫn nước tốt',
            'Kiểm tra đất trước khi tưới'
        ],
        products: [
            { name: 'Thuốc diệt nấm Pro', price: 45000 },
            { name: 'Đất trồng cây chuyên dụng', price: 35000 }
        ]
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSendMessage = () => {
        if (!inputMessage.trim()) return;

        const newMessage = {
            id: messages.length + 1,
            type: 'user',
            content: inputMessage,
            timestamp: new Date(),
            image: selectedImage
        };

        setMessages(prev => [...prev, newMessage]);
        setInputMessage('');
        setSelectedImage(null);
        
        // Simulate AI response
        setIsTyping(true);
        setTimeout(() => {
            const aiResponse = {
                id: messages.length + 2,
                type: 'ai',
                content: generateAIResponse(inputMessage),
                timestamp: new Date(),
                suggestions: ['Hỏi thêm', 'Lưu tư vấn', 'Xem sản phẩm liên quan']
            };
            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);
        }, 2000);
    };

    const generateAIResponse = (message) => {
        const responses = {
            'bệnh': 'Dựa trên mô tả của bạn, cây có thể bị bệnh thối rễ. Tôi khuyên bạn nên kiểm tra rễ cây và giảm tần suất tưới nước. Bạn có thể chụp ảnh cây để tôi chuẩn đoán chính xác hơn không?',
            'chăm sóc': 'Để chăm sóc cây tốt, bạn cần chú ý đến ánh sáng, nước, độ ẩm và nhiệt độ. Mỗi loại cây có yêu cầu khác nhau. Bạn đang trồng loại cây nào?',
            'phân bón': 'Phân bón rất quan trọng cho sự phát triển của cây. Tôi khuyên dùng phân hữu cơ 1-2 lần/tháng. Bạn muốn tìm hiểu về loại phân nào cụ thể?'
        };

        for (const [key, response] of Object.entries(responses)) {
            if (message.toLowerCase().includes(key)) {
                return response;
            }
        }

        return 'Cảm ơn câu hỏi của bạn! Tôi sẽ phân tích và đưa ra lời khuyên phù hợp nhất. Bạn có thể cung cấp thêm thông tin chi tiết về tình trạng cây không?';
    };

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setSelectedImage(e.target.result);
                setShowImageDialog(true);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleImageAnalysis = () => {
        setShowImageDialog(false);
        setAnalysisProgress(0);
        
        // Simulate analysis progress
        const interval = setInterval(() => {
            setAnalysisProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setDiagnosisResult(mockDiagnosis);
                    return 100;
                }
                return prev + 10;
            });
        }, 300);
    };

    const handleVoiceRecord = () => {
        setIsRecording(!isRecording);
        // Implement voice recording logic
    };

    const handleTextToSpeech = (text) => {
        setIsSpeaking(!isSpeaking);
        // Implement text-to-speech logic
    };

    const saveCareSchedule = () => {
        const schedule = {
            id: Date.now(),
            plantName: plantProfile?.name || 'Cây không xác định',
            tasks: [
                { task: 'Tưới nước', frequency: 'Thứ 2, 4, 6', time: '08:00' },
                { task: 'Phun sương', frequency: 'Hàng ngày', time: '18:00' },
                { task: 'Bón phân', frequency: 'Tháng 1 lần', time: '09:00' }
            ],
            createdAt: new Date()
        };
        setSavedConsultations(prev => [...prev, schedule]);
    };

    const TabPanel = ({ children, value, index }) => (
        <div hidden={value !== index}>
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );

    return (
        <Box sx={{
            bgcolor: 'linear-gradient(135deg, #f5f7fa 0%, #c3e6cb 100%)',
            minHeight: '100vh',
            py: { xs: 2, md: 4 },
            fontFamily: 'Roboto, sans-serif',
        }}>
            <Container maxWidth="xl">
                {/* Header */}
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography variant="h3" fontWeight="bold" gutterBottom sx={{ letterSpacing: 1, color: theme.palette.primary.main }}>
                        AI Plant Expert
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
                        Tư vấn chuyên nghiệp • Chuẩn đoán bệnh • Chăm sóc thông minh
                    </Typography>
                </Box>

                <Grid container spacing={4} alignItems="stretch">
                    {/* Left Sidebar */}
                    <Grid item xs={12} md={3}>
                        <Stack spacing={3}>
                            {/* <Paper elevation={3} sx={{ p: 3, borderRadius: 4, bgcolor: '#fff' }}>
                                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', fontWeight: 700 }}>
                                    <Spa sx={{ mr: 1, color: theme.palette.success.main }} /> Hồ sơ cây
                                </Typography>
                                <Stack spacing={2}>
                                    {plantProfiles.map(plant => (
                                        <Card 
                                            key={plant.id} 
                                            sx={{ 
                                                borderRadius: 3, 
                                                boxShadow: '0 2px 8px rgba(60, 180, 80, 0.08)',
                                                cursor: 'pointer',
                                                transition: 'box-shadow 0.2s',
                                                '&:hover': { boxShadow: 6, borderColor: theme.palette.primary.light },
                                                border: plantProfile?.id === plant.id ? `2px solid ${theme.palette.primary.main}` : '2px solid transparent',
                                            }}
                                            onClick={() => setPlantProfile(plant)}
                                        >
                                            <CardContent sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                                                <Avatar sx={{ bgcolor: theme.palette.success.light, mr: 2 }}>
                                                    <Spa />
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="subtitle1" fontWeight="bold">
                                                        {plant.name}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {plant.scientificName}
                                                    </Typography>
                                                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
                                                        <Chip 
                                                            label={plant.difficulty} 
                                                            size="small" 
                                                            color={plant.difficulty === 'Dễ' ? 'success' : 'warning'} 
                                                        />
                                                        <Typography variant="body2" color="success.main" fontWeight={600}>
                                                            {plant.careScore}%
                                                        </Typography>
                                                    </Stack>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </Stack>
                            </Paper> */}

                            {/* Quick Actions */}
                            <Paper elevation={3} sx={{ p: 3, borderRadius: 4, bgcolor: '#fff' }}>
                                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', fontWeight: 700 }}>
                                    <Lightbulb sx={{ mr: 1, color: theme.palette.warning.main }} /> Tác vụ nhanh
                                </Typography>
                                <Stack spacing={2}>
                                    <Button
                                        variant="outlined"
                                        startIcon={<PhotoCamera />}
                                        onClick={() => fileInputRef.current?.click()}
                                        fullWidth
                                        sx={{ borderRadius: 3, fontWeight: 600 }}
                                    >
                                        Chụp ảnh chuẩn đoán
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        startIcon={<Schedule />}
                                        onClick={saveCareSchedule}
                                        fullWidth
                                        sx={{ borderRadius: 3, fontWeight: 600 }}
                                    >
                                        Lưu lịch chăm sóc
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        startIcon={<Assessment />}
                                        fullWidth
                                        sx={{ borderRadius: 3, fontWeight: 600 }}
                                    >
                                        Báo cáo sức khỏe
                                    </Button>
                                </Stack>
                            </Paper>
                        </Stack>
                    </Grid>

                    {/* Main Content */}
                    <Grid item xs={12} md={6}>
                        <Paper elevation={6} sx={{ height: { xs: 'auto', md: '720px' }, display: 'flex', flexDirection: 'column', borderRadius: 5, bgcolor: '#fafdff', boxShadow: '0 4px 24px rgba(60, 180, 80, 0.10)' }}>
                            {/* Chat Header */}
                            <Box sx={{ p: 3, borderBottom: '1px solid #e0e0e0', bgcolor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, position: 'sticky', top: 0, zIndex: 1 }}>
                                <Stack direction="row" alignItems="center" spacing={2}>
                                    <Avatar sx={{ bgcolor: theme.palette.primary.main, width: 48, height: 48 }}>
                                        <SmartToy fontSize="medium" />
                                    </Avatar>
                                    <Box>
                                        <Typography variant="h6" fontWeight={700}>AI Plant Expert</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Đang hoạt động • Phản hồi trong 2-3 giây
                                        </Typography>
                                    </Box>
                                    <Box sx={{ ml: 'auto' }}>
                                        <Tooltip title="Cài đặt">
                                            <IconButton>
                                                <Settings />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                </Stack>
                            </Box>

                            {/* Messages */}
                            <Box sx={{ flexGrow: 1, overflow: 'auto', p: { xs: 1, md: 3 }, bgcolor: '#fafdff' }}>
                                {messages.map(message => (
                                    <Box key={message.id} sx={{ mb: 2, display: 'flex', flexDirection: message.type === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-end' }}>
                                        {message.type === 'ai' && (
                                            <Avatar sx={{ bgcolor: theme.palette.primary.main, width: 36, height: 36, mr: 1 }}>
                                                <SmartToy fontSize="small" />
                                            </Avatar>
                                        )}
                                        <Paper 
                                            sx={{ 
                                                p: 2, 
                                                maxWidth: '70%',
                                                borderRadius: message.type === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                                                bgcolor: message.type === 'user' ? theme.palette.primary.main : '#fff',
                                                color: message.type === 'user' ? '#fff' : 'inherit',
                                                boxShadow: 2,
                                                transition: 'background 0.2s',
                                            }}
                                        >
                                            <Typography sx={{ wordBreak: 'break-word' }}>{message.content}</Typography>
                                            {message.image && (
                                                <Box sx={{ mt: 1 }}>
                                                    <img 
                                                        src={message.image} 
                                                        alt="Uploaded" 
                                                        style={{ width: '100%', maxWidth: '200px', borderRadius: '8px' }}
                                                    />
                                                </Box>
                                            )}
                                            {message.suggestions && (
                                                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                                                    {message.suggestions.map((suggestion, idx) => (
                                                        <Chip 
                                                            key={idx}
                                                            label={suggestion}
                                                            size="small"
                                                            clickable
                                                            onClick={() => setInputMessage(suggestion)}
                                                            sx={{ bgcolor: theme.palette.grey[100], fontWeight: 500 }}
                                                        />
                                                    ))}
                                                </Stack>
                                            )}
                                            <Typography variant="caption" sx={{ mt: 1, display: 'block', opacity: 0.7, textAlign: message.type === 'user' ? 'right' : 'left' }}>
                                                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </Typography>
                                        </Paper>
                                        {message.type === 'user' && (
                                            <Avatar sx={{ bgcolor: theme.palette.secondary.main, width: 36, height: 36, ml: 1 }}>
                                                U
                                            </Avatar>
                                        )}
                                    </Box>
                                ))}
                                {isTyping && (
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                        <Avatar sx={{ bgcolor: theme.palette.primary.main, width: 36, height: 36, mr: 1 }}>
                                            <SmartToy fontSize="small" />
                                        </Avatar>
                                        <Paper sx={{ p: 2, borderRadius: 3, bgcolor: '#fff' }}>
                                            <Typography>AI đang suy nghĩ...</Typography>
                                            <LinearProgress sx={{ mt: 1 }} />
                                        </Paper>
                                    </Box>
                                )}
                                <div ref={messagesEndRef} />
                            </Box>

                            {/* Input Area */}
                            <Box sx={{ p: 3, borderTop: '1px solid #e0e0e0', bgcolor: '#fff', borderBottomLeftRadius: 20, borderBottomRightRadius: 20 }}>
                                {selectedImage && (
                                    <Box sx={{ mb: 2 }}>
                                        <img 
                                            src={selectedImage} 
                                            alt="Selected" 
                                            style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
                                        />
                                    </Box>
                                )}
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <TextField
                                        fullWidth
                                        placeholder="Hỏi về cây cảnh, bệnh hại, cách chăm sóc..."
                                        value={inputMessage}
                                        onChange={(e) => setInputMessage(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                        InputProps={{
                                            sx: { borderRadius: 3, bgcolor: theme.palette.grey[50] },
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <Tooltip title="Tải ảnh lên">
                                                        <IconButton onClick={() => fileInputRef.current?.click()}>
                                                            <PhotoCamera />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title={isRecording ? 'Dừng ghi âm' : 'Ghi âm'}>
                                                        <IconButton 
                                                            onClick={handleVoiceRecord}
                                                            color={isRecording ? 'error' : 'default'}
                                                        >
                                                            {isRecording ? <MicOff /> : <Mic />}
                                                        </IconButton>
                                                    </Tooltip>
                                                </InputAdornment>
                                            )
                                        }}
                                    />
                                    <Button
                                        variant="contained"
                                        onClick={handleSendMessage}
                                        disabled={!inputMessage.trim()}
                                        sx={{ minWidth: '60px', borderRadius: 3, height: 48, fontWeight: 700 }}
                                    >
                                        <Send />
                                    </Button>
                                </Stack>
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Right Sidebar */}
                    <Grid item xs={12} md={3}>
                        <Stack spacing={3}>
                            {/* Plant Profile Details */}
                            {plantProfile && (
                                <Paper elevation={3} sx={{ p: 3, borderRadius: 4, bgcolor: '#fff' }}>
                                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', fontWeight: 700 }}>
                                        <Spa sx={{ mr: 1, color: theme.palette.success.main }} /> Chi tiết cây
                                    </Typography>
                                    <Typography variant="h6" color="success.main" fontWeight={700}>
                                        {plantProfile.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                        {plantProfile.scientificName}
                                    </Typography>
                                    <Stack spacing={1}>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Brightness5 sx={{ mr: 1, color: '#FF9800' }} />
                                            <Typography variant="body2">{plantProfile.light}</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Opacity sx={{ mr: 1, color: '#2196F3' }} />
                                            <Typography variant="body2">{plantProfile.water}</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Thermostat sx={{ mr: 1, color: '#F44336' }} />
                                            <Typography variant="body2">{plantProfile.temperature}</Typography>
                                        </Box>
                                    </Stack>
                                    <Box sx={{ mt: 2 }}>
                                        <Typography variant="subtitle2" gutterBottom>
                                            Điểm chăm sóc:
                                        </Typography>
                                        <LinearProgress 
                                            variant="determinate" 
                                            value={plantProfile.careScore} 
                                            sx={{ height: 8, borderRadius: 4 }}
                                        />
                                        <Typography variant="body2" color="success.main" sx={{ mt: 1 }}>
                                            {plantProfile.careScore}% - Tuyệt vời!
                                        </Typography>
                                    </Box>
                                </Paper>
                            )}

                            {/* Diagnosis Result */}
                            {diagnosisResult && (
                                <Paper elevation={3} sx={{ p: 3, borderRadius: 4, bgcolor: '#fff' }}>
                                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', fontWeight: 700 }}>
                                        <EmojiObjects sx={{ mr: 1, color: theme.palette.warning.main }} /> Kết quả chuẩn đoán
                                    </Typography>
                                    <Alert severity="warning" sx={{ mb: 2, borderRadius: 2 }}>
                                        <Typography variant="subtitle2">
                                            {diagnosisResult.disease}
                                        </Typography>
                                        <Typography variant="body2">
                                            Độ tin cậy: {diagnosisResult.confidence}%
                                        </Typography>
                                    </Alert>
                                    <Accordion>
                                        <AccordionSummary expandIcon={<ExpandMore />}>
                                            <Typography>Cách điều trị</Typography>
                                        </AccordionSummary>
                                        <AccordionDetails>
                                            <List dense>
                                                {diagnosisResult.treatment.map((step, idx) => (
                                                    <ListItem key={idx}>
                                                        <ListItemIcon>
                                                            <CheckCircle color="success" />
                                                        </ListItemIcon>
                                                        <ListItemText primary={step} />
                                                    </ListItem>
                                                ))}
                                            </List>
                                        </AccordionDetails>
                                    </Accordion>
                                    <Button
                                        variant="outlined"
                                        fullWidth
                                        sx={{ mt: 2, borderRadius: 3, fontWeight: 600 }}
                                        onClick={() => navigate('/products')}
                                    >
                                        Xem sản phẩm điều trị
                                    </Button>
                                </Paper>
                            )}

                            {/* Analysis Progress */}
                            {analysisProgress > 0 && analysisProgress < 100 && (
                                <Paper elevation={3} sx={{ p: 3, borderRadius: 4, bgcolor: '#fff' }}>
                                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', fontWeight: 700 }}>
                                        <Search sx={{ mr: 1, color: theme.palette.info.main }} /> Đang phân tích...
                                    </Typography>
                                    <LinearProgress 
                                        variant="determinate" 
                                        value={analysisProgress} 
                                        sx={{ height: 8, borderRadius: 4 }}
                                    />
                                    <Typography variant="body2" sx={{ mt: 1 }}>
                                        {analysisProgress}% hoàn thành
                                    </Typography>
                                </Paper>
                            )}

                            {/* Care Tips */}
                            <Paper elevation={3} sx={{ p: 3, borderRadius: 4, bgcolor: '#fff' }}>
                                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', fontWeight: 700 }}>
                                    <Lightbulb sx={{ mr: 1, color: theme.palette.info.main }} /> Mẹo chăm sóc
                                </Typography>
                                <Stack spacing={2}>
                                    <Alert severity="info" icon={<Opacity />} sx={{ borderRadius: 2 }}>
                                        <Typography variant="body2">
                                            Kiểm tra độ ẩm đất bằng cách cắm ngón tay xuống 2-3cm
                                        </Typography>
                                    </Alert>
                                    <Alert severity="success" icon={<Brightness5 />} sx={{ borderRadius: 2 }}>
                                        <Typography variant="body2">
                                            Xoay chậu cây mỗi tuần để cây nhận ánh sáng đều
                                        </Typography>
                                    </Alert>
                                    <Alert severity="warning" icon={<Spa />} sx={{ borderRadius: 2 }}>
                                        <Typography variant="body2">
                                            Cắt tỉa lá già, lá vàng để cây tập trung dinh dưỡng
                                        </Typography>
                                    </Alert>
                                </Stack>
                            </Paper>
                        </Stack>
                    </Grid>
                </Grid>

                {/* Image Analysis Dialog */}
                <Dialog open={showImageDialog} onClose={() => setShowImageDialog(false)}>
                    <DialogTitle>Phân tích hình ảnh</DialogTitle>
                    <DialogContent>
                        {selectedImage && (
                            <img 
                                src={selectedImage} 
                                alt="Analysis" 
                                style={{ width: '100%', maxWidth: '400px', borderRadius: '8px' }}
                            />
                        )}
                        <Typography sx={{ mt: 2 }}>
                            AI sẽ phân tích hình ảnh để chuẩn đoán tình trạng cây của bạn.
                        </Typography>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setShowImageDialog(false)}>Hủy</Button>
                        <Button onClick={handleImageAnalysis} variant="contained">
                            Phân tích ngay
                        </Button>
                    </DialogActions>
                </Dialog>

                {/* Hidden File Input */}
                <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    accept="image/*"
                    onChange={handleImageUpload}
                />
            </Container>

            {/* Floating Action Button */}
            <Fab
                color="primary"
                sx={{
                    position: 'fixed',
                    bottom: 32,
                    right: 32,
                    width: 72,
                    height: 72,
                    boxShadow: '0 4px 24px rgba(60, 180, 80, 0.18)',
                    borderRadius: '50%',
                    zIndex: 1200
                }}
                onClick={() => navigate('/products')}
            >
                <Typography variant="h5">🛒</Typography>
            </Fab>
        </Box>
    );
};

// LightningBoltIcon fallback for quick actions
const LightningBoltIcon = (props) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M7 2v11h3v9l7-12h-4l4-8z" fill="currentColor" />
    </svg>
);

export default AIConsultantPage;