const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const strokes = [];

const app = express();
app.use(cors());
const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: '*', methods: ['GET', 'POST'] }
});

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.emit('history', strokes);

    socket.on('draw', (data) => {
        strokes.push(data);
        socket.broadcast.emit('draw', data);
    });

    socket.on('clear', () => {
        strokes.length = 0;
        io.emit('clear');
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
