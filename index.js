const express = require('express');
const http = require('http');


const { processNewPosition } = require('./usecases/tracking.usecase');

const { SocketIoGateway, HTTP_PORT } = require('./infrastructure/websockets/socket.gateway');
const { createTcpServer, TCP_PORT } = require('./infrastructure/tcp/tcp.server');
const { displayBanner } = require('./infrastructure/banner');
const logger = require('./infrastructure/logger'); 

const app = express();
const httpServer = http.createServer(app);

const realTimeGateway = new SocketIoGateway(httpServer); 

const tcpServer = createTcpServer((rawMsg) => {
    processNewPosition(rawMsg, realTimeGateway); 
});

function initializeServers() {
    httpServer.listen(HTTP_PORT, () => {
        logger.success(`Socket.io Gateway iniciado em: http://localhost:${HTTP_PORT}`);
        logger.info(`Pronto para enviar dados ao Frontend.`);
    });

    tcpServer.listen(TCP_PORT, () => {
        logger.success(`TCP Tracker Server ESCUTANDO na porta: ${TCP_PORT}`);
        logger.info(`Lembrete: Configure o CRX3 Mini para enviar dados para SEU_IP:${TCP_PORT}`);
        logger.separator();
    });
}


logger.separator();
displayBanner('CRX3', initializeServers); 