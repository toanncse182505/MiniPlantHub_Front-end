import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Grid,
  Avatar,
  IconButton,
  Switch,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemSecondaryAction,
  Paper,
  LinearProgress,
  Badge,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Rating,
  Tooltip,
  Snackbar,
  Alert
} from '@mui/material';
import {
  Notifications,
  WaterDrop,
  LocalFlorist,
  WbSunny,
  Thermostat,
  Schedule,
  Add,
  Edit,
  Delete,
  Settings,
  NotificationsActive,
  NotificationsOff,
  CheckCircle,
  Warning,
  Info,
  TrendingUp,
  CalendarToday,
  Science,
  Spa,
  ExpandMore,
  Star,
  PhotoCamera,
  Timeline,
  Analytics
} from '@mui/icons-material';

const PlantCareReminder = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openSettingsDialog, setOpenSettingsDialog] = useState(false);
  const [openProgressDialog, setOpenProgressDialog] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [notifications, setNotifications] = useState(true);

  // Sample data cho cây đã mua
  const [myPlants, setMyPlants] = useState([
    {
      id: 1,
      name: 'Cây Trầu Bà',
      image: '/api/placeholder/200/150',
      purchaseDate: '2024-01-15',
      species: 'Pothos',
      health: 85,
      nextWatering: '2024-07-09',
      nextFertilizing: '2024-07-15',
      location: 'Phòng khách',
      careLevel: 'Dễ',
      size: 'Trung bình',
      pot: 'Chậu gốm 15cm',
      lastWatered: '2024-07-06',
      lastFertilized: '2024-07-01',
      notifications: {
        watering: true,
        fertilizing: true,
        pruning: true,
        repotting: false
      },
      careSchedule: {
        watering: { frequency: 3, unit: 'days' },
        fertilizing: { frequency: 2, unit: 'weeks' },
        pruning: { frequency: 1, unit: 'month' },
        repotting: { frequency: 1, unit: 'year' }
      },
      progress: [
        { date: '2024-07-01', height: 25, leaves: 12, health: 80 },
        { date: '2024-07-05', height: 26, leaves: 13, health: 85 }
      ]
    },
    {
      id: 2,
      name: 'Cây Lưỡi Hổ',
      image: '/api/placeholder/200/150',
      purchaseDate: '2024-02-01',
      species: 'Sansevieria',
      health: 92,
      nextWatering: '2024-07-12',
      nextFertilizing: '2024-07-20',
      location: 'Phòng ngủ',
      careLevel: 'Rất dễ',
      size: 'Lớn',
      pot: 'Chậu nhựa 20cm',
      lastWatered: '2024-07-05',
      lastFertilized: '2024-06-20',
      notifications: {
        watering: true,
        fertilizing: true,
        pruning: false,
        repotting: true
      },
      careSchedule: {
        watering: { frequency: 1, unit: 'week' },
        fertilizing: { frequency: 1, unit: 'month' },
        pruning: { frequency: 6, unit: 'months' },
        repotting: { frequency: 2, unit: 'years' }
      },
      progress: [
        { date: '2024-06-01', height: 45, leaves: 8, health: 90 },
        { date: '2024-07-01', height: 47, leaves: 9, health: 92 }
      ]
    },
    {
      id: 3,
      name: 'Cây Hạnh Phúc',
      image: '/api/placeholder/200/150',
      purchaseDate: '2024-03-10',
      species: 'Dracaena',
      health: 78,
      nextWatering: '2024-07-08',
      nextFertilizing: '2024-07-18',
      location: 'Ban công',
      careLevel: 'Trung bình',
      size: 'Nhỏ',
      pot: 'Chậu sứ 12cm',
      lastWatered: '2024-07-05',
      lastFertilized: '2024-06-18',
      notifications: {
        watering: true,
        fertilizing: true,
        pruning: true,
        repotting: true
      },
      careSchedule: {
        watering: { frequency: 2, unit: 'days' },
        fertilizing: { frequency: 3, unit: 'weeks' },
        pruning: { frequency: 2, unit: 'months' },
        repotting: { frequency: 1, unit: 'year' }
      },
      progress: [
        { date: '2024-06-10', height: 30, leaves: 15, health: 75 },
        { date: '2024-07-01', height: 32, leaves: 16, health: 78 }
      ]
    }
  ]);

  // Upcoming tasks
  const [upcomingTasks, setUpcomingTasks] = useState([
    {
      id: 1,
      plantId: 1,
      plantName: 'Cây Trầu Bà',
      task: 'Tưới nước',
      dueDate: '2024-07-09',
      priority: 'high',
      completed: false
    },
    {
      id: 2,
      plantId: 3,
      plantName: 'Cây Hạnh Phúc',
      task: 'Tưới nước',
      dueDate: '2024-07-08',
      priority: 'high',
      completed: false
    },
    {
      id: 3,
      plantId: 2,
      plantName: 'Cây Lưỡi Hổ',
      task: 'Bón phân',
      dueDate: '2024-07-12',
      priority: 'medium',
      completed: false
    }
  ]);

  const handleCompleteTask = (taskId) => {
    setUpcomingTasks(tasks => 
      tasks.map(task => 
        task.id === taskId ? { ...task, completed: true } : task
      )
    );
    setSnackbar({
      open: true,
      message: 'Đã hoàn thành nhiệm vụ!',
      severity: 'success'
    });
  };

  const handleWaterPlant = (plantId) => {
    setMyPlants(plants => 
      plants.map(plant => 
        plant.id === plantId 
          ? { 
              ...plant, 
              lastWatered: new Date().toISOString().split('T')[0],
              nextWatering: new Date(Date.now() + plant.careSchedule.watering.frequency * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
            }
          : plant
      )
    );
    setSnackbar({
      open: true,
      message: 'Đã tưới nước thành công!',
      severity: 'success'
    });
  };

  const getDaysUntilTask = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getTaskPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'default';
    }
  };

  const getHealthColor = (health) => {
    if (health >= 80) return 'success';
    if (health >= 60) return 'warning';
    return 'error';
  };

  const renderDashboard = () => (
    <Box>
      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: '#e8f5e8' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Avatar sx={{ bgcolor: 'success.main', mr: 2 }}>
                  <LocalFlorist />
                </Avatar>
                <Box>
                  <Typography variant="h6">{myPlants.length}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Cây đang chăm sóc
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: '#e3f2fd' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                  <Schedule />
                </Avatar>
                <Box>
                  <Typography variant="h6">{upcomingTasks.filter(t => !t.completed).length}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Nhiệm vụ hôm nay
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: '#fff3e0' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Avatar sx={{ bgcolor: 'warning.main', mr: 2 }}>
                  <TrendingUp />
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {Math.round(myPlants.reduce((sum, plant) => sum + plant.health, 0) / myPlants.length)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Sức khỏe trung bình
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: '#fce4ec' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
                  <NotificationsActive />
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {myPlants.filter(p => Object.values(p.notifications).some(n => n)).length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Thông báo đang bật
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Upcoming Tasks */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
          <Schedule sx={{ mr: 1 }} />
          Nhiệm vụ hôm nay
        </Typography>
        <List>
          {upcomingTasks.filter(task => !task.completed).map((task) => (
            <ListItem key={task.id} divider>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: getTaskPriorityColor(task.priority) + '.main' }}>
                  {task.task === 'Tưới nước' ? <WaterDrop /> : <LocalFlorist />}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="body1">{task.plantName}</Typography>
                    <Chip 
                      label={task.task} 
                      size="small" 
                      color={getTaskPriorityColor(task.priority)}
                    />
                  </Box>
                }
                secondary={
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="body2">
                      {getDaysUntilTask(task.dueDate) === 0 ? 'Hôm nay' : 
                       getDaysUntilTask(task.dueDate) === 1 ? 'Ngày mai' :
                       `${getDaysUntilTask(task.dueDate)} ngày nữa`}
                    </Typography>
                    {getDaysUntilTask(task.dueDate) <= 0 && (
                      <Warning color="error" fontSize="small" />
                    )}
                  </Box>
                }
              />
              <ListItemSecondaryAction>
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => handleCompleteTask(task.id)}
                  startIcon={<CheckCircle />}
                >
                  Hoàn thành
                </Button>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );

  const renderMyPlants = () => (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h5">Cây của tôi</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenAddDialog(true)}
        >
          Thêm cây mới
        </Button>
      </Box>

      <Grid container spacing={3}>
        {myPlants.map((plant) => (
          <Grid item xs={12} sm={6} md={4} key={plant.id}>
            <Card sx={{ height: '100%' }}>
              <CardMedia
                component="img"
                height="200"
                image={plant.image}
                alt={plant.name}
              />
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                  <Typography variant="h6">{plant.name}</Typography>
                  <Chip 
                    label={plant.careLevel} 
                    size="small" 
                    color={plant.careLevel === 'Dễ' ? 'success' : 
                           plant.careLevel === 'Trung bình' ? 'warning' : 'error'}
                  />
                </Box>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {plant.species} • {plant.location}
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2">Sức khỏe</Typography>
                    <Typography variant="body2" color={getHealthColor(plant.health) + '.main'}>
                      {plant.health}%
                    </Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={plant.health} 
                    color={getHealthColor(plant.health)}
                    sx={{ mt: 0.5 }}
                  />
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <WaterDrop sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                    Tưới tiếp theo: {new Date(plant.nextWatering).toLocaleDateString('vi-VN')}
                  </Typography>
                  <Typography variant="body2">
                    <LocalFlorist sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                    Bón phân tiếp theo: {new Date(plant.nextFertilizing).toLocaleDateString('vi-VN')}
                  </Typography>
                </Box>

                <Box display="flex" gap={1} sx={{ mb: 2 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<WaterDrop />}
                    onClick={() => handleWaterPlant(plant.id)}
                    disabled={new Date(plant.lastWatered).toDateString() === new Date().toDateString()}
                  >
                    Tưới nước
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Analytics />}
                    onClick={() => {
                      setSelectedPlant(plant);
                      setOpenProgressDialog(true);
                    }}
                  >
                    Theo dõi
                  </Button>
                </Box>

                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <IconButton size="small" onClick={() => {
                    setSelectedPlant(plant);
                    setOpenSettingsDialog(true);
                  }}>
                    <Settings />
                  </IconButton>
                  <Box display="flex" gap={0.5}>
                    <Tooltip title="Thông báo tưới nước">
                      <IconButton size="small" color={plant.notifications.watering ? 'primary' : 'default'}>
                        <WaterDrop />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Thông báo bón phân">
                      <IconButton size="small" color={plant.notifications.fertilizing ? 'primary' : 'default'}>
                        <LocalFlorist />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  const renderCareGuide = () => (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Hướng dẫn chăm sóc</Typography>
      
      {myPlants.map((plant) => (
        <Accordion key={plant.id} sx={{ mb: 2 }}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Box display="flex" alignItems="center" gap={2}>
              <Avatar src={plant.image} />
              <Box>
                <Typography variant="h6">{plant.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {plant.species}
                </Typography>
              </Box>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'bold' }}>
                  <WaterDrop sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Tưới nước
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Tưới {plant.careSchedule.watering.frequency} lần/{plant.careSchedule.watering.unit}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Lần cuối: {new Date(plant.lastWatered).toLocaleDateString('vi-VN')}
                </Typography>
                <Typography variant="body2">
                  Lần tiếp theo: {new Date(plant.nextWatering).toLocaleDateString('vi-VN')}
                </Typography>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'bold' }}>
                  <LocalFlorist sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Bón phân
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Bón {plant.careSchedule.fertilizing.frequency} lần/{plant.careSchedule.fertilizing.unit}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Lần cuối: {new Date(plant.lastFertilized).toLocaleDateString('vi-VN')}
                </Typography>
                <Typography variant="body2">
                  Lần tiếp theo: {new Date(plant.nextFertilizing).toLocaleDateString('vi-VN')}
                </Typography>
              </Grid>
            </Grid>
            
            <Divider sx={{ my: 2 }} />
            
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'bold' }}>
              Mẹo chăm sóc
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              • Đặt cây ở nơi có ánh sáng gián tiếp
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              • Kiểm tra độ ẩm đất trước khi tưới
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              • Lau lá định kỳ để tăng khả năng quang hợp
            </Typography>
            <Typography variant="body2">
              • Quan sát lá để phát hiện sớm các vấn đề
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );

  const renderSettings = () => (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Cài đặt</Typography>
      
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Thông báo</Typography>
        <FormControlLabel
          control={
            <Switch
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
          }
          label="Bật thông báo"
        />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Nhận thông báo khi đến thời gian chăm sóc cây
        </Typography>
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Múi giờ</Typography>
        <FormControl fullWidth>
          <InputLabel>Múi giờ</InputLabel>
          <Select value="Asia/Ho_Chi_Minh" label="Múi giờ">
            <MenuItem value="Asia/Ho_Chi_Minh">Việt Nam (UTC+7)</MenuItem>
          </Select>
        </FormControl>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Sao lưu dữ liệu</Typography>
        <Button variant="outlined" sx={{ mr: 2 }}>
          Xuất dữ liệu
        </Button>
        <Button variant="outlined">
          Nhập dữ liệu
        </Button>
      </Paper>
    </Box>
  );

  // Dialogs
  const AddPlantDialog = () => (
    <Dialog open={openAddDialog} onClose={() => setOpenAddDialog(false)} maxWidth="sm" fullWidth>
      <DialogTitle>Thêm cây mới</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Tên cây"
          fullWidth
          variant="outlined"
          sx={{ mb: 2 }}
        />
        <TextField
          margin="dense"
          label="Loài"
          fullWidth
          variant="outlined"
          sx={{ mb: 2 }}
        />
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Mức độ chăm sóc</InputLabel>
          <Select label="Mức độ chăm sóc">
            <MenuItem value="Dễ">Dễ</MenuItem>
            <MenuItem value="Trung bình">Trung bình</MenuItem>
            <MenuItem value="Khó">Khó</MenuItem>
          </Select>
        </FormControl>
        <TextField
          margin="dense"
          label="Vị trí"
          fullWidth
          variant="outlined"
          sx={{ mb: 2 }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpenAddDialog(false)}>Hủy</Button>
        <Button onClick={() => setOpenAddDialog(false)} variant="contained">
          Thêm
        </Button>
      </DialogActions>
    </Dialog>
  );

  const ProgressDialog = () => (
    <Dialog open={openProgressDialog} onClose={() => setOpenProgressDialog(false)} maxWidth="md" fullWidth>
      <DialogTitle>
        Theo dõi tiến trình - {selectedPlant?.name}
      </DialogTitle>
      <DialogContent>
        {selectedPlant && (
          <Box>
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={4}>
                <Paper sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h4" color="primary">
                    {selectedPlant.progress[selectedPlant.progress.length - 1]?.height}cm
                  </Typography>
                  <Typography variant="body2">Chiều cao</Typography>
                </Paper>
              </Grid>
              <Grid item xs={4}>
                <Paper sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h4" color="success.main">
                    {selectedPlant.progress[selectedPlant.progress.length - 1]?.leaves}
                  </Typography>
                  <Typography variant="body2">Số lá</Typography>
                </Paper>
              </Grid>
              <Grid item xs={4}>
                <Paper sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h4" color="warning.main">
                    {selectedPlant.health}%
                  </Typography>
                  <Typography variant="body2">Sức khỏe</Typography>
                </Paper>
              </Grid>
            </Grid>
            
            <Typography variant="h6" sx={{ mb: 2 }}>Lịch sử chăm sóc</Typography>
            <List>
              {selectedPlant.progress.map((entry, index) => (
                <ListItem key={index}>
                  <ListItemText
                    primary={`${new Date(entry.date).toLocaleDateString('vi-VN')}`}
                    secondary={`Chiều cao: ${entry.height}cm • Số lá: ${entry.leaves} • Sức khỏe: ${entry.health}%`}
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpenProgressDialog(false)}>Đóng</Button>
      </DialogActions>
    </Dialog>
  );

  const SettingsDialog = () => (
    <Dialog open={openSettingsDialog} onClose={() => setOpenSettingsDialog(false)} maxWidth="sm" fullWidth>
      <DialogTitle>
        Cài đặt chăm sóc - {selectedPlant?.name}
      </DialogTitle>
      <DialogContent>
        {selectedPlant && (
          <Box>
            <Typography variant="h6" sx={{ mb: 2 }}>Thông báo</Typography>
            <FormControlLabel
              control={<Switch checked={selectedPlant.notifications.watering} />}
              label="Thông báo tưới nước"
            />
            <FormControlLabel
              control={<Switch checked={selectedPlant.notifications.fertilizing} />}
              label="Thông báo bón phân"
            />
            <FormControlLabel
              control={<Switch checked={selectedPlant.notifications.pruning} />}
              label="Thông báo cắt tỉa"
            />
            <FormControlLabel
              control={<Switch checked={selectedPlant.notifications.repotting} />}
              label="Thông báo thay chậu"
            />
            
            <Typography variant="h6" sx={{ mb: 2, mt: 3 }}>Lịch chăm sóc</Typography>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ mb: 1 }}>Tưới nước</Typography>
              <Box display="flex" gap={1} alignItems="center">
                <TextField
                  type="number"
                  size="small"
                  value={selectedPlant.careSchedule.watering.frequency}
                  sx={{ width: 80 }}
                />
                <FormControl size="small" sx={{ minWidth: 120 }}>
                  <InputLabel>Đơn vị</InputLabel>
                  <Select value={selectedPlant.careSchedule.watering.unit} label="Đơn vị">
                    <MenuItem value="days">Ngày</MenuItem>
                    <MenuItem value="weeks">Tuần</MenuItem>
                    <MenuItem value="months">Tháng</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ mb: 1 }}>Bón phân</Typography>
              <Box display="flex" gap={1} alignItems="center">
                <TextField
                  type="number"
                  size="small"
                  value={selectedPlant.careSchedule.fertilizing.frequency}
                  sx={{ width: 80 }}
                />
                <FormControl size="small" sx={{ minWidth: 120 }}>
                  <InputLabel>Đơn vị</InputLabel>
                  <Select value={selectedPlant.careSchedule.fertilizing.unit} label="Đơn vị">
                    <MenuItem value="days">Ngày</MenuItem>
                    <MenuItem value="weeks">Tuần</MenuItem>
                    <MenuItem value="months">Tháng</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpenSettingsDialog(false)}>Hủy</Button>
        <Button onClick={() => setOpenSettingsDialog(false)} variant="contained">
          Lưu
        </Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          🌱 Chăm sóc cây của tôi
        </Typography>
        <Badge badgeContent={upcomingTasks.filter(t => !t.completed).length} color="error">
          <IconButton
            color={notifications ? 'primary' : 'default'}
            onClick={() => setNotifications(!notifications)}
          >
            {notifications ? <NotificationsActive /> : <NotificationsOff />}
          </IconButton>
        </Badge>
      </Box>

      {/* Navigation Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
          <Tab label="Tổng quan" />
          <Tab label="Cây của tôi" />
          <Tab label="Hướng dẫn" />
          <Tab label="Cài đặt" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      {activeTab === 0 && renderDashboard()}
      {activeTab === 1 && renderMyPlants()}
      {activeTab === 2 && renderCareGuide()}
      {activeTab === 3 && renderSettings()}

      {/* Dialogs */}
      <AddPlantDialog />
      <ProgressDialog />
      <SettingsDialog />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default PlantCareReminder;