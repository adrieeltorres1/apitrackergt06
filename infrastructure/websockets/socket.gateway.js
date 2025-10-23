const socketIo = require('socket.io');
const { RealTimeGateway } = require('../../core/domain'); 

const HTTP_PORT = 3001; 
const FRONTEND_ORIGIN = 'http://localhost:5173'; 

class SocketIoGateway extends RealTimeGateway {
    constructor(httpServer) {
        super();
        
        this.io = socketIo(httpServer, {
            cors: {
                origin: FRONTEND_ORIGIN,
                methods: ["GET", "POST"]
            }
        });

        this.io.on('connection', (socket) => {
             console.log(`[SOCKET.IO] Cliente conectado do ID: ${socket.id}`);
        });
    }

    /**
     * 
     * @param {Position} position
     */
    sendPositionUpdate(position) {
        
        this.io.emit('rastreador-update', position);
    }
}

module.exports = { 
    SocketIoGateway,
    HTTP_PORT 
};