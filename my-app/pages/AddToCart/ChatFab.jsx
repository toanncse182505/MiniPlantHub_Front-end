import React from 'react';
import { Fab } from '@mui/material';
import { Chat } from '@mui/icons-material';

const ChatFab = () => (
    <Fab
        color="success"
        sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            '&:hover': {
                transform: 'scale(1.1)',
                boxShadow: 6
            },
            transition: 'all 0.3s ease'
        }}
    >
        <Chat />
    </Fab>
);

export default ChatFab; 